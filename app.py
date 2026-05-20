import streamlit as st

st.title("My First Streamlit App")
st.write("Hello, Streamlit!")

st.write("---")

st.write("아래에 이름을 입력하고 실습을 시작해보세요.")

name = st.text_input("이름을 입력하세요")

if st.button("실습 시작"):
    if name:
        st.write(f"{name}님, 환영합니다! 실습을 시작해볼까요?")
    else:
        st.write("이름을 입력한 뒤 실습 시작 버튼을 눌러주세요.")
