/* Standalone experimental Flite SLT wrapper. No network or file calls. */
#include "flite.h"
#include <stdint.h>
extern cst_voice *register_cmu_us_slt(const char *voice_directory);
extern void unregister_cmu_us_slt(cst_voice *voice);
static cst_voice *voice = 0;
static cst_wave *wave = 0;
int lga_voice_init(void) {
    if (voice) return 1;
    flite_init();
    voice = register_cmu_us_slt(0);
    return voice != 0;
}
void lga_release(void) {
    if (wave) { delete_wave(wave); wave=0; }
}
int lga_speak(const char *text) {
    lga_release();
    if (!text || !*text || !lga_voice_init()) return 0;
    wave = flite_text_to_wave(text, voice);
    return wave ? wave->num_samples : 0;
}
uintptr_t lga_samples(void) { return wave ? (uintptr_t)wave->samples : 0; }
int lga_rate(void) { return wave ? wave->sample_rate : 0; }
int lga_channels(void) { return wave ? wave->num_channels : 0; }
void lga_close(void) {
    lga_release();
    if (voice) { unregister_cmu_us_slt(voice); voice=0; }
}
