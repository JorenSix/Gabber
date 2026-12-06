#define main gabber_bridge_main
#include "../gabber_wasm_bridge.cc"
#undef main
#include <cassert>
int main() {
    for (int fs : {44100, 48000}) {
        initialize(fs, 36, 110, 440, 30000, 0);
        assert(min_band <= max_band);
        float centers[4096];
        int count = bandcenters(centers, 4096);
        assert(count == analyzerRef->bandpass_bands_end());
        float limited[2] = {-1, -2};
        assert(bandcenters(limited, 1) == 1 && limited[1] == -2);
        for (int b = min_band; b <= max_band; ++b) {
            assert(centers[b] >= 110 && centers[b] <= fs / 2.0);
            int index = max_band - b;
            assert(index >= 0 && index < max_band - min_band + 1);
            if (b < max_band) assert(centers[b] > centers[b + 1]);
        }
        // Analyze a settled tone and locate its strongest average coefficient.
        for (double hz : {220., 440., 880.}) {
            gaborator::coefs<float> coefficients(*analyzerRef);
            std::vector<float> signal(fs * 2);
            for (size_t t = 0; t < signal.size(); ++t)
                signal[t] = sin(2 * M_PI * hz * t / fs);
            analyzerRef->analyze(signal.data(), 0, signal.size(), coefficients);
            std::vector<double> sum(count, 0), n(count, 0);
            process([&](int b, int64_t, std::complex<float>& c) {
                sum[b] += std::abs(c); n[b]++;
            }, min_band, max_band + 1, fs / 2, fs * 3 / 2, coefficients);
            int peak = min_band;
            for (int b = min_band; b <= max_band; ++b)
                if (n[b] && sum[b]/n[b] > sum[peak]/n[peak]) peak = b;
            assert(std::abs(log2(centers[peak]/hz)) <= 1.0/36 + 1e-6);
        }
        delete coefsRef; delete analyzerRef; delete paramsRef; delete buf;
    }
    std::cout << "Analyzer axis and tone checks passed\n";
}
