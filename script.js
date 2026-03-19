// 현재 입력된 수식을 저장하는 변수
let current = '';

// 버튼을 눌렀을 때 호출되는 함수
function press(value) {
  // + - * / 이후에는 소수점 다시 쓸 수 있게 초기화
  const lastNumber = current.split(/[\+\-\*\/]/).pop();
  if (value === '.' && lastNumber.includes('.')) return;
  current += value;
  document.getElementById('display').textContent = current;
}// = 버튼을 눌렀을 때 계산
function calculate() {
  try {
    current = String(eval(current));
    document.getElementById('display').textContent = current;
  } catch {
    document.getElementById('display').textContent = '오류';
    current = '';
  }
}

// C 버튼을 눌렀을 때 초기화
function clearAll() {
  current = '';
  document.getElementById('display').textContent = '0';
}