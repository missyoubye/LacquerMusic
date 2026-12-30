//! 频段能量：一组 RBJ 带通 + 峰值包络，把正在播放的采样拆成对数频段。
//!
//! 纯计算模块，不依赖音频库，方便单独跑数值验证。
//! 铭牌上的波形就是把这些频段电平铺成柱子。

pub const BANDS: usize = 40;

/// 对数分布的频段中心频率：55 Hz 到 16 kHz（采样率不够时自动收到 0.45×Nyquist）。
pub fn centers(sample_rate: f32) -> Vec<f32> {
    let lo = 55.0_f32;
    let hi = 16000.0_f32.min(sample_rate * 0.45).max(lo * 2.0);
    let n = BANDS;
    (0..n)
        .map(|i| {
            let t = i as f32 / (n - 1) as f32;
            lo * (hi / lo).powf(t)
        })
        .collect()
}

/// RBJ cookbook 带通（constant 0 dB peak gain）
#[derive(Clone, Copy)]
struct Biquad {
    b0: f32,
    b1: f32,
    b2: f32,
    a1: f32,
    a2: f32,
    x1: f32,
    x2: f32,
    y1: f32,
    y2: f32,
}

impl Biquad {
    fn bandpass(sr: f32, f: f32, q: f32) -> Self {
        let w0 = 2.0 * std::f32::consts::PI * (f / sr).clamp(1e-5, 0.49);
        let alpha = w0.sin() / (2.0 * q);
        let a0 = 1.0 + alpha;
        Self {
            b0: alpha / a0,
            b1: 0.0,
            b2: -alpha / a0,
            a1: -2.0 * w0.cos() / a0,
            a2: (1.0 - alpha) / a0,
            x1: 0.0,
            x2: 0.0,
            y1: 0.0,
            y2: 0.0,
        }
    }

    #[inline]
    fn process(&mut self, x: f32) -> f32 {
        let y = self.b0 * x + self.b1 * self.x1 + self.b2 * self.x2
            - self.a1 * self.y1
            - self.a2 * self.y2;
        self.x2 = self.x1;
        self.x1 = x;
        self.y2 = self.y1;
        self.y1 = y;
        y
    }
}

/// 一组带通 + 每块的峰值包络。按块（block）出电平，块长由调用方控制。
pub struct BandBank {
    filters: Vec<Biquad>,
    centers: Vec<f32>,
    peak: Vec<f32>,
    env: Vec<f32>,
    level: Vec<f32>,
    decay: f32,
    db_floor: f32,
    db_span: f32,
}

impl BandBank {
    pub fn new(sample_rate: f32) -> Self {
        let sr = if sample_rate.is_finite() && sample_rate > 8000.0 {
            sample_rate
        } else {
            44100.0
        };
        let centers = centers(sr);
        let q = 1.6_f32;
        let filters = centers.iter().map(|f| Biquad::bandpass(sr, *f, q)).collect();
        Self {
            filters,
            centers,
            peak: vec![0.0; BANDS],
            env: vec![0.0; BANDS],
            level: vec![0.0; BANDS],
            // 每块约 12 ms，衰减 0.86 让柱子落得干脆又有余韵
            decay: 0.86,
            db_floor: -52.0,
            db_span: 48.0,
        }
    }

    pub fn centers(&self) -> &[f32] {
        &self.centers
    }

    /// 逐样本喂入（单声道混音后的值）
    #[inline]
    pub fn push(&mut self, x: f32) {
        if !x.is_finite() {
            return;
        }
        for (i, f) in self.filters.iter_mut().enumerate() {
            let y = f.process(x).abs();
            if y > self.peak[i] {
                self.peak[i] = y;
            }
        }
    }

    /// 块末结算：算出 0..1 的电平，供界面直接画柱高
    pub fn settle(&mut self) -> &[f32] {
        for i in 0..BANDS {
            let p = self.peak[i];
            self.peak[i] = 0.0;
            let v = if p > self.env[i] {
                p
            } else {
                self.env[i] * self.decay
            };
            self.env[i] = v;
            let db = 20.0 * (v + 1e-7).log10();
            let n = (db - self.db_floor) / self.db_span;
            self.level[i] = n.clamp(0.0, 1.0);
        }
        &self.level
    }

    pub fn reset(&mut self) {
        for f in self.filters.iter_mut() {
            f.x1 = 0.0;
            f.x2 = 0.0;
            f.y1 = 0.0;
            f.y2 = 0.0;
        }
        self.peak.iter_mut().for_each(|v| *v = 0.0);
        self.env.iter_mut().for_each(|v| *v = 0.0);
        self.level.iter_mut().for_each(|v| *v = 0.0);
    }
}
