// 윈도우 기본 클릭음(매우 경쾌하고 딱딱한 플라스틱 소리) 기반의 실제 오디오 파일 로드
const clickAudio = new Audio('click.mp3');
clickAudio.volume = 1.0;

function playBlueSwitchSound() {
    // 소리가 겹쳐서 나도 끊기지 않도록 매번 복제하여 독립 재생
    const soundClone = clickAudio.cloneNode();
    soundClone.play().catch(e => {
        console.error("Audio playback failed:", e);
    });
}

// 특정 인덱스의 카피바라를 물리적으로 누르는 애니메이션 처리
function animateSlot(index) {
    const wrapper = document.getElementById(`keyring-${index}`);
    if (!wrapper) return;
    
    // RGB 색상 랜덤 생성: 매 타건마다 화려한 게이밍 RGB 색상 할당
    const randomHue = Math.floor(Math.random() * 360);
    wrapper.style.setProperty('--neon-color', `hsl(${randomHue}, 100%, 65%)`);
    
    const keycap = wrapper.querySelector('.keycap');
    const svg = wrapper.querySelector('.capybara-svg');
    
    // 오디오 파일 재생
    playBlueSwitchSound();

    // 애니메이션 적용
    keycap.classList.add('pressed');
    wrapper.classList.add('pressed'); // RGB LED 효과 트리거용
    wrapper.style.transform = 'translateY(5px)';
    if(svg) svg.style.transform = 'scale(0.95, 1.05)';

    // 애니메이션 복구 (타건감을 위해 복구 시간을 150ms로 약간 늘림)
    setTimeout(() => {
        keycap.classList.remove('pressed');
        wrapper.classList.remove('pressed'); // LED 효과 서서히 꺼짐(CSS transition)
        wrapper.style.transform = 'translateY(0)';
        if(svg) svg.style.transform = 'scale(1, 1)';
    }, 150);
}

// 전역(파이썬)에서 호출될 함수: 4개 중 랜덤으로 하나를 선택하여 애니메이션 재생
window.triggerGlobalKeyPress = function() {
    const randomIndex = Math.floor(Math.random() * 4);
    animateSlot(randomIndex);
};

// 마우스로 수동 클릭할 때도 작동하게 지원
document.addEventListener('DOMContentLoaded', () => {
    for(let i=0; i<4; i++) {
        const wrapper = document.getElementById(`keyring-${i}`);
        if(wrapper) {
            wrapper.addEventListener('mousedown', () => animateSlot(i));
        }
    }
});
