
/* ========================================
   냉장고 속 레시피 - 재료 입력 기능
   담당자: 팀원 1
   파일명: js/input.js
======================================== */


/* 1. 사용자 입력 재료 저장 배열 */

// 다른 JS 파일에서도 사용하는 공통 변수
const selectedIngredients = [];


(() => {

    /* 2. HTML 요소 가져오기 */

    const ingredientForm =
        document.getElementById("ingredient-form");

    const ingredientInput =
        document.getElementById("ingredient-input");

    const ingredientList =
        document.getElementById("ingredient-list");

    const ingredientCount =
        document.getElementById("ingredient-count");

    const ingredientEmpty =
        document.getElementById("ingredient-empty");

    const ingredientTemplate =
        document.getElementById("ingredient-template");

    const clearButton =
        document.getElementById("clear-button");

    const inputMessage =
        document.getElementById("input-message");


    /* 3. 입력 안내 메시지 표시 */

    function showInputMessage(message, type = "") {

        inputMessage.textContent = message;
        inputMessage.className = type;

    }


    /* 4. 재료 목록 화면 갱신 */

    function renderIngredients() {

        // 기존 화면에 표시된 재료 목록 제거
        ingredientList.replaceChildren();

        // 저장된 재료를 하나씩 화면에 표시
        selectedIngredients.forEach((ingredient, index) => {

            // HTML에 작성된 재료 템플릿 복제
            const item =
                ingredientTemplate.content.cloneNode(true);

            const ingredientName =
                item.querySelector(".ingredient-name");

            const deleteButton =
                item.querySelector(".delete-button");

            // 재료 이름 표시
            ingredientName.textContent = ingredient;

            // 삭제 버튼 설정
            deleteButton.setAttribute(
                "aria-label",
                `${ingredient} 삭제`
            );

            // 개별 재료 삭제 이벤트
            deleteButton.addEventListener("click", () => {

                removeIngredient(index);

            });

            // 재료 목록에 추가
            ingredientList.appendChild(item);

        });

        // 현재 보유 재료 개수 갱신
        ingredientCount.textContent =
            selectedIngredients.length;

        // 재료가 없을 때 안내 문구 표시
        ingredientEmpty.hidden =
            selectedIngredients.length > 0;

        // 재료가 없으면 전체 삭제 버튼 비활성화
        clearButton.disabled =
            selectedIngredients.length === 0;

    }


    /* 5. 재료 추가 기능 */

    function addIngredient() {

        // 입력값의 앞뒤 공백 제거
        const ingredient = ingredientInput.value.trim();

        // 빈 문자열 입력 방지
        if (ingredient === "") {

            showInputMessage(
                "재료 이름을 입력해주세요.",
                "error"
            );

            ingredientInput.focus();

            return;

        }

        // 중복 재료 입력 방지
        if (selectedIngredients.includes(ingredient)) {

            showInputMessage(
                "이미 추가된 재료입니다.",
                "error"
            );

            ingredientInput.focus();

            return;

        }

        // 배열에 재료 추가
        selectedIngredients.push(ingredient);

        // 재료 목록 갱신
        renderIngredients();

        // 성공 메시지 표시
        showInputMessage(
            `${ingredient}이(가) 추가되었습니다.`,
            "success"
        );

        // 입력창 초기화
        ingredientInput.value = "";

        // 다음 재료를 바로 입력할 수 있도록 설정
        ingredientInput.focus();

    }


    /* 6. 개별 재료 삭제 기능 */

    function removeIngredient(index) {

        // 삭제할 재료 이름 저장
        const removedIngredient =
            selectedIngredients[index];

        // 배열에서 해당 재료 삭제
        selectedIngredients.splice(index, 1);

        // 재료 목록 갱신
        renderIngredients();

        // 삭제 메시지 표시
        showInputMessage(
            `${removedIngredient}이(가) 삭제되었습니다.`,
            "success"
        );

        ingredientInput.focus();

    }


    /* 7. 전체 재료 삭제 기능 */

    function clearIngredients() {

        // 배열에 저장된 모든 재료 삭제
        selectedIngredients.length = 0;

        // 재료 목록 갱신
        renderIngredients();

        // 입력창 초기화
        ingredientInput.value = "";

        // 전체 삭제 메시지 표시
        showInputMessage(
            "모든 재료가 삭제되었습니다.",
            "success"
        );

        ingredientInput.focus();

    }


    /* 8. 재료 추가 이벤트 */

    // 추가 버튼 클릭 또는 Enter 키 입력
    ingredientForm.addEventListener("submit", (event) => {

        // 기본 페이지 새로고침 방지
        event.preventDefault();

        // 재료 추가 함수 실행
        addIngredient();

    });
    // 빈 입력과 공백만 입력한 경우를 같은 메시지로 안내한다.
    ingredientForm.noValidate = true;

    /* 9. 전체 삭제 버튼 이벤트 */

    clearButton.addEventListener("click", () => {

        clearIngredients();

    });


    /* 10. 새로운 재료 입력 시 이전 메시지 제거 */

    ingredientInput.addEventListener("input", () => {

        showInputMessage("");

    });


    /* 11. 웹사이트 초기 실행 */

    renderIngredients();

})();
