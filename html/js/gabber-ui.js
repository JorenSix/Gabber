'use strict';
const canvas = document.getElementById('c');
const labelsCanvas = document.getElementById('d');
const labelsContext = labelsCanvas.getContext('2d');
const glslCtx = SwissGL(canvas);
const unitSelect = document.getElementById('frequency_unit');
const readout = document.getElementById('readout');
const status = document.getElementById('status');
const button = document.getElementById('toggle_audio');
const pitchPanel = document.body.dataset.pitch ? new PitchPanel() : null;
let gabber = null;
let lastPointer = null;
let perspective = 0.3;
const controls = {};

function bindControl(key, sliderId, numberId, onChange = () => {}) {
    const slider = document.getElementById(sliderId);
    const number = document.getElementById(numberId);
    const sync = value => {
        slider.value = number.value = value;
        slider.setAttribute('aria-valuetext', key === 'min' || key === 'max' ?
            `MIDI ${value}, ${FrequencyAxis.hz(value).toFixed(2)} Hz` : String(value));
        onChange(Number(value));
    };
    slider.addEventListener('input', () => sync(slider.value));
    number.addEventListener('input', () => { if (number.value !== '' && number.validity.valid) sync(number.value); });
    number.addEventListener('change', () => {
        const value = Number(number.value);
        sync(number.value === '' || !Number.isFinite(value) ? Number(slider.value) :
            Math.round(Math.max(Number(number.min), Math.min(Number(number.max), value))));
    });
    sync(slider.value);
    controls[key] = {slider, number};
}
for (const key of ['min', 'max']) {
    bindControl(key, `${key}_freq_slider`, `${key}_number`, value => {
        document.getElementById(`${key}_freq_value`).textContent = `MIDI · ${FrequencyAxis.hz(value).toFixed(2)} Hz`;
    });
}
if(pitchPanel) bindControl('kde','kde_bandwidth','kde_number');
bindControl('bands', 'bands_per_octave_slider', 'bands_number');
bindControl('perspective', 'perspective_slider', 'perspective_number', value => { perspective = value / 100; });

function resizeCanvases() {
    const dpr = window.devicePixelRatio || 1;
    for (const surface of [canvas, labelsCanvas]) {
        const width = Math.round(surface.clientWidth * dpr), height = Math.round(surface.clientHeight * dpr);
        if (surface.width !== width || surface.height !== height) {
            surface.width = width; surface.height = height;
        }
    }
    labelsContext.setTransform(dpr, 0, 0, dpr, 0, 0);
    return dpr;
}
function plotRect() {
    const kdeWidth = pitchPanel ? Math.max(52,Math.min(180,canvas.clientWidth*0.17)) : 0;
    const x = pitchPanel ? 72 + kdeWidth + 16 : 88;
    return {x, y:30, width:Math.max(1,canvas.clientWidth-x-16), height:Math.max(1,canvas.clientHeight-76),
        kde:pitchPanel ? {x:72,width:kdeWidth} : null};
}
function frequencies() {
    return gabber?.frequencies || [FrequencyAxis.hz(Number(controls.min.slider.value)), FrequencyAxis.hz(Number(controls.max.slider.value))];
}
function setRunning(running) {
    pitchPanel?.setRunning(running);
    for (const key of ['min', 'max', 'bands']) {
        controls[key].slider.disabled = controls[key].number.disabled = running;
    }
    button.textContent = running ? 'Stop' : (pitchPanel ? 'Start tracking' : 'Start microphone');
}
button.addEventListener('click', () => {
    if (gabber) {
        gabber.free(); gabber = null; glslCtx.reset(); setRunning(false);
        status.textContent = 'Stopped';
    } else {
        let options;
        try { options = pitchPanel?.options() || {}; }
        catch (error) {status.textContent = error.message;return;}
        setRunning(true); status.textContent = options.audio ? 'Loading…' : 'Microphone…';
        const session = new Gabber(Number(controls.min.slider.value), Number(controls.max.slider.value),
            Number(controls.bands.slider.value), (state, message) => {
                if (gabber !== session) return;
                if (state === 'error') {
                    session.free();
                    gabber = null; setRunning(false); status.textContent = `Microphone unavailable: ${message}`;
                } else status.textContent = state;
            }, options);
        gabber = session;
    }
});
document.getElementById('fullscreen').addEventListener('click', async () => {
    try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.getElementById('viewport').requestFullscreen();
    } catch (error) { status.textContent = `Fullscreen unavailable: ${error.message}`; }
});
const plot = document.getElementById('plot');
plot.addEventListener('pointermove', event => { lastPointer = {x:event.clientX, y:event.clientY}; });
plot.addEventListener('pointerleave', () => { lastPointer = null; });

function drawOverlay(rect) {
    const ctx = labelsContext, unit = unitSelect.value, bins = frequencies();
    ctx.clearRect(0, 0, labelsCanvas.clientWidth, labelsCanvas.clientHeight);
    ctx.font = '12px system-ui'; ctx.lineWidth = 1; ctx.setLineDash([]);
    ctx.fillStyle = '#50627c'; ctx.textAlign = 'left';
    const heading = {hz:'Hz (log)',midi:'MIDI note',cents:'MIDI cents'}[unit];
    if(pitchPanel) {
        ctx.fillText(heading,8,16);
        ctx.fillText('Pitch KDE',rect.kde.x,16);
        ctx.fillText('Gaborator · pitch trace',rect.x,16);
        pitchPanel.drawKDE(ctx,rect,bins,rect.kde);
        ctx.fillStyle = '#50627c';
    } else ctx.fillText('Frequency · '+heading,rect.x,16);
    ctx.textAlign = 'right';
    for (const tick of FrequencyAxis.ticks(bins, rect.height, unit)) {
        const y = rect.y + FrequencyAxis.yAt(tick.hz, rect.height, bins);
        ctx.strokeStyle = '#e4eaf5'; ctx.beginPath(); ctx.moveTo(rect.kde?.x || rect.x, y); ctx.lineTo(rect.x + rect.width, y); ctx.stroke();
        ctx.fillText(tick.label, (rect.kde?.x || rect.x) - 10, y + 4);
    }
    const duration = gabber?.audioContext ? gabber.historyDuration : 399 * 1024 / 48000;
    ctx.textAlign = 'center';
    for (const tick of FrequencyAxis.timeTicks(duration, rect.width)) {
        const time = 1 - 2 * tick.age / duration;
        const projected = time * (1 - 0.4 * perspective) - 0.35 * perspective;
        const x = rect.x + rect.width * (projected + 1) / 2;
        ctx.strokeStyle = '#d1dcef'; ctx.beginPath(); ctx.moveTo(x,rect.y+rect.height);ctx.lineTo(x,rect.y+rect.height+5);ctx.stroke();
        // Keep labels within the plot's full canvas bounds.
        const labelX = Math.max(25, Math.min(labelsCanvas.clientWidth - 16, x));
        ctx.fillText(tick.label, labelX, rect.y + rect.height + 20);
    }
    ctx.textAlign = 'left'; ctx.fillText('Time relative to latest audio (s)', rect.x, rect.y + rect.height + 39);
    ctx.strokeStyle = '#a8b9d1';ctx.strokeRect(rect.x,rect.y,rect.width,rect.height);
    const bounds = labelsCanvas.getBoundingClientRect();
    const x = lastPointer && lastPointer.x - bounds.left, y = lastPointer && lastPointer.y - bounds.top;
    if (!lastPointer || x < rect.x || x > rect.x+rect.width || y < rect.y || y > rect.y+rect.height) {
        readout.textContent = `${unit === 'hz' ? 'Hz' : 'Hz + ' + (unit === 'midi' ? 'MIDI note' : 'MIDI cents')}`;
        return;
    }
    const hz = FrequencyAxis.hzAt(y-rect.y,rect.height,bins);
    const screenX = 2*(x-rect.x)/rect.width-1;
    const screenY = 1-2*(y-rect.y)/rect.height;
    const timePosition = (screenX - screenY*0.15*perspective + 0.2*perspective) / (1-0.4*perspective);
    const age = gabber?.timeAt(screenX,screenY,perspective) ?? duration * Math.max(0, Math.min(1,(1-timePosition)/2));
    const label = FrequencyAxis.format(hz) + (unit === 'hz' ? '' : ` · ${FrequencyAxis.format(hz,unit)}`);
    readout.textContent = `${label} · −${age.toFixed(2)} s`;
    ctx.strokeStyle = '#1a57cc';ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(rect.x,y);ctx.lineTo(rect.x+rect.width,y);ctx.stroke();ctx.setLineDash([]);
    ctx.font = '12px ui-monospace, monospace';ctx.textAlign = 'left';
    const labelWidth = ctx.measureText(label).width + 16;
    const left = Math.max(rect.x,Math.min(x+12,rect.x+rect.width-labelWidth));
    const top = Math.max(rect.y+2,y-30);
    ctx.fillStyle = '#eaf1ff';ctx.fillRect(left,top,labelWidth,24);ctx.fillStyle = '#163f88';ctx.fillText(label,left+8,top+16);
}
function render() {
    const dpr = resizeCanvases(), rect = plotRect();
    if (gabber) gabber.frame(glslCtx,perspective,[Math.round(rect.x*dpr),Math.round((canvas.clientHeight-rect.y-rect.height)*dpr),Math.round(rect.width*dpr),Math.round(rect.height*dpr)]);
    drawOverlay(rect);
    requestAnimationFrame(render);
}
requestAnimationFrame(render);

// Accessible tabs, including keyboard navigation.
const tabs = [...document.querySelectorAll('[role=tab]')];
function selectTab(selected) {
    for (const tab of tabs) {
        const active = tab === selected;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
    }
}
for (const tab of tabs) {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', event => {
        let index = tabs.indexOf(tab);
        if(event.key === 'ArrowRight') index = (index+1)%tabs.length;
        else if(event.key === 'ArrowLeft') index = (index+tabs.length-1)%tabs.length;
        else if(event.key === 'Home') index = 0;
        else if(event.key === 'End') index = tabs.length-1;
        else return;
        event.preventDefault();selectTab(tabs[index]);tabs[index].focus();
    });
}
const settingsToggle = document.getElementById('settings_toggle');
function showSettings(show) {
    document.body.classList.toggle('settings-open',show);
    settingsToggle.setAttribute('aria-expanded',String(show));
    if(show)tabs.find(tab=>tab.getAttribute('aria-selected')==='true').focus();
    else settingsToggle.focus();
}
settingsToggle.addEventListener('click',()=>showSettings(!document.body.classList.contains('settings-open')));
document.getElementById('settings_close').addEventListener('click',()=>showSettings(false));
document.addEventListener('keydown',event=>{if(event.key==='Escape' && document.body.classList.contains('settings-open'))showSettings(false);});

const splitter = document.getElementById('splitter');
const viewport = document.getElementById('viewport');
const widthKey = 'gabber.settingsWidth';
let preferredWidth = 280;
try { preferredWidth = Number(localStorage.getItem(widthKey)) || 280; } catch {}

function resizeSettings(width) {
    const available = viewport.clientWidth;
    const max = Math.floor(available * (available <= 720 ? 0.9 : 0.65));
    const min = Math.min(232, max);
    const actual = Math.round(Math.max(min, Math.min(max, width)));
    viewport.style.setProperty('--settings-width', actual + 'px');
    splitter.setAttribute('aria-valuemin', min);
    splitter.setAttribute('aria-valuemax', max);
    splitter.setAttribute('aria-valuenow', actual);
    splitter.setAttribute('aria-valuetext', actual + ' pixels');
    return actual;
}
function saveWidth() {
    try { localStorage.setItem(widthKey, preferredWidth); } catch {}
}
splitter.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary) return;
    splitter.setPointerCapture(event.pointerId);
});
splitter.addEventListener('pointermove', event => {
    if (splitter.hasPointerCapture(event.pointerId)) {
        preferredWidth = resizeSettings(viewport.getBoundingClientRect().right - event.clientX);
    }
});
splitter.addEventListener('lostpointercapture', saveWidth);
splitter.addEventListener('keydown', event => {
    const current = Number(splitter.getAttribute('aria-valuenow'));
    const widths = {ArrowLeft:current + 16, ArrowRight:current - 16, Home:0, End:Infinity};
    if (!Object.hasOwn(widths,event.key)) return;
    event.preventDefault();
    preferredWidth = resizeSettings(widths[event.key]);
    saveWidth();
});
new ResizeObserver(() => resizeSettings(preferredWidth)).observe(viewport);
