import webview
from pynput import keyboard
import os
import threading
import time
import ctypes

# 화면 크기 측정을 위한 Windows API 연동
user32 = ctypes.windll.user32
screen_width = user32.GetSystemMetrics(0)
screen_height = user32.GetSystemMetrics(1)

# 배너 광고처럼 띄울 창 크기 지정 (2x2 배열에 맞춤)
widget_width = 300
widget_height = 400

# 우측 하단 배치 계산 (-20은 여백, -60은 윈도우 작업표시줄 높이 고려)
pos_x = screen_width - widget_width - 20
pos_y = screen_height - widget_height - 60

import sys

# PyInstaller로 패키징되었을 때 임시 압축 해제 폴더 인식
def get_base_path():
    if getattr(sys, 'frozen', False) and hasattr(sys, '_MEIPASS'):
        return sys._MEIPASS
    return os.path.dirname(os.path.abspath(__file__))

current_dir = get_base_path()
html_path = 'file:///' + os.path.join(current_dir, 'index.html').replace('\\', '/')

window = webview.create_window(
    'Capybara Keyring Widget', 
    url=html_path, 
    transparent=False,  # 배경색상을 CSS에서 처리 
    frameless=True,    # 배너 광고처럼 테두리, 제목표시줄 완전 제거
    on_top=True,       # 항상 위에 유지
    width=widget_width, 
    height=widget_height,
    x=pos_x,
    y=pos_y
)

def on_press(key):
    """전역 키보드 감지 함수"""
    # Insert 키를 누르면 앱 즉시 종료
    if key == keyboard.Key.insert:
        os._exit(0)

    # 상하좌우 방향키를 누를 때만 카피바라 작동 기능
    if key in (keyboard.Key.up, keyboard.Key.down, keyboard.Key.left, keyboard.Key.right):
        try:
            window.evaluate_js('window.triggerGlobalKeyPress()')
        except Exception as e:
            pass

def start_keyboard_listener():
    """키보드 감지 스레드를 시작합니다."""
    time.sleep(1)
    with keyboard.Listener(on_press=on_press) as listener:
        listener.join()

if __name__ == '__main__':
    listener_thread = threading.Thread(target=start_keyboard_listener, daemon=True)
    listener_thread.start()
    webview.start()
