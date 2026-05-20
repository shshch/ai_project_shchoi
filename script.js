/*
  초보자 수업용 자바스크립트 파일
  - 버튼 클릭 이벤트를 등록한다.
  - 이름 입력값을 검사한다.
  - 성공/경고 메시지를 화면에 표시한다.
*/

// HTML에서 사용할 요소를 미리 찾아 변수에 담아둔다.
const nameInput = document.getElementById("nameInput");
const startButton = document.getElementById("startButton");
const messageBox = document.getElementById("messageBox");

/*
  메시지 박스의 스타일과 내용을 한 번에 바꾸는 함수
  type에는 "success" 또는 "warning"이 들어간다.
*/
function showMessage(text, type) {
  messageBox.textContent = text;
  messageBox.className = `message-box ${type}`;
}

// 버튼을 누르면 입력값을 확인한 뒤 상황에 맞는 메시지를 보여준다.
startButton.addEventListener("click", () => {
  // 앞뒤 공백을 제거해서 공백만 입력한 경우도 비어 있는 값으로 처리한다.
  const name = nameInput.value.trim();

  if (name) {
    showMessage(
      `${name}님, 환영합니다! AI 협업 개발 실습을 시작합니다.`,
      "success"
    );
  } else {
    showMessage("이름을 입력한 뒤 다시 시도해주세요", "warning");
  }
});

// Enter 키를 눌렀을 때도 버튼 클릭과 같은 동작을 하도록 연결한다.
nameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    startButton.click();
  }
});
