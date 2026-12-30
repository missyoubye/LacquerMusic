//! 频谱取样：挂在 EQ 之后、Sink 之前，逐样本喂给频段能量库，
//! 每约 12 ms 结算一次，发布到共享数组供前端画铭牌波形。

use std::sync::{Arc, Mutex};

use rodio::Source;

use crate::specbank::{BandBank, BANDS};

/// 每块多少个单声道样本结算一次：44100 Hz 下 512 样本 ≈ 11.6 ms
const BLOCK: u32 = 512;

pub struct SpectrumTap<S> {
    inner: S,
    bank: BandBank,
    shared: Arc<Mutex<[f32; BANDS]>>,
    /// 每帧声道数（只取第 0 声道分析，保持与分析采样率一致）
    channels: u16,
    /// 当前帧里走到第几个声道
    frame: u16,
    acc: u32,
}

impl<S: Source<Item = f32>> SpectrumTap<S> {
    pub fn new(inner: S, shared: Arc<Mutex<[f32; BANDS]>>) -> Self {
        let bank = BandBank::new(inner.sample_rate() as f32);
        let channels = inner.channels().max(1);
        Self {
            inner,
            bank,
            shared,
            channels,
            frame: 0,
            acc: 0,
        }
    }

    fn publish(&mut self) {
        let level = self.bank.settle();
        if let Ok(mut g) = self.shared.lock() {
            g.copy_from_slice(level);
        }
    }
}

impl<S: Source<Item = f32>> Iterator for SpectrumTap<S> {
    type Item = f32;

    fn next(&mut self) -> Option<f32> {
        let sample = self.inner.next()?;

        // 只分析每帧的第 0 声道：混成单声道会把分析采样率砍半，频段整体翻倍
        if self.frame == 0 {
            self.bank.push(sample);
            self.acc += 1;
            if self.acc >= BLOCK {
                self.acc = 0;
                self.publish();
            }
        }
        self.frame = (self.frame + 1) % self.channels;

        Some(sample)
    }
}

impl<S: Source<Item = f32>> Source for SpectrumTap<S> {
    fn current_frame_len(&self) -> Option<usize> {
        self.inner.current_frame_len()
    }
    fn channels(&self) -> u16 {
        self.inner.channels()
    }
    fn sample_rate(&self) -> u32 {
        self.inner.sample_rate()
    }
    fn total_duration(&self) -> Option<std::time::Duration> {
        self.inner.total_duration()
    }
    fn try_seek(&mut self, pos: std::time::Duration) -> Result<(), rodio::source::SeekError> {
        let r = self.inner.try_seek(pos);
        if r.is_ok() {
            // 跳转后滤波器状态清零，避免把跳转前的余量当成新峰值
            self.bank.reset();
            self.frame = 0;
            self.acc = 0;
        }
        r
    }
}
