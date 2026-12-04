
/* ========================================
   냉장고 속 레시피 - 추천 결과 출력
   담당자: 우승희
   파일명: js/result.js
======================================== */


/* 1. 추천 결과 출력 함수 */

function displayResults(results) {

    // HTML 요소 가져오기
    const recipeResults =
        document.getElementById("recipe-results");

    const recipeTemplate =
        document.getElementById("recipe-template");

    const resultMessage =
        document.getElementById("result-message");


    /* 2. 이전 추천 결과 제거 */

    recipeResults.replaceChildren();


    /* 3. 추천 결과가 없는 경우 */

   if (!Array.isArray(results) || results.length === 0) {

        resultMessage.textContent =
            "입력한 재료로 추천할 수 있는 요리가 없습니다.";

        resultMessage.className = "error";

        return;

    }


    /* 4. 추천 결과 안내 메시지 */

    resultMessage.textContent =
        `총 ${results.length}개의 요리를 추천합니다. ` +
        "재료 일치율이 높은 순서대로 확인해보세요.";

    resultMessage.className = "success";


    /* 5. 추천 요리 카드 생성 */

    results.forEach(recipe => {

        // HTML 요리 카드 템플릿 복제
        const card =
            recipeTemplate.content.cloneNode(true);


        /* 6. 요리 카드 내부 요소 가져오기 */

        const nameElement =
            card.querySelector(".recipe-name");

        const imageElement =
            card.querySelector(".recipe-image");

        const matchRateElement =
            card.querySelector(".match-rate");

        const matchedElement =
            card.querySelector(".matched-ingredients");

        const missingElement =
            card.querySelector(".missing-ingredients");

        const requiredElement =
            card.querySelector(".required-ingredients");

        const stepsElement =
            card.querySelector(".recipe-steps");


        /* 7. 요리 이름 출력 */

        nameElement.textContent = recipe.name;


        /* 8. 요리 이미지 출력 */

        if (recipe.image) {

            // 이미지 파일을 찾을 수 없는 경우 숨김
            imageElement.addEventListener("error", () => {

                imageElement.hidden = true;

            });

            imageElement.src = recipe.image;

            imageElement.alt = recipe.name;

            imageElement.hidden = false;

        } else {

            imageElement.hidden = true;

        }


        /* 9. 재료 일치율 출력 */

        matchRateElement.textContent =
            `재료 일치율 ${recipe.matchRate}%`;


        /* 10. 일치하는 재료 출력 */

        matchedElement.textContent =
            recipe.matchedIngredients.join(", ") || "없음";


        /* 11. 부족한 재료 출력 */

        missingElement.textContent =
            recipe.missingIngredients.join(", ") || "없음";

        // 부족한 재료가 없으면 녹색으로 표시
        missingElement.classList.toggle(
            "complete",
            recipe.missingIngredients.length === 0
        );


        /* 12. 전체 필요 재료 출력 */

        recipe.ingredients.forEach(ingredient => {

            const li = document.createElement("li");

            li.textContent = ingredient;

            requiredElement.appendChild(li);

        });


        /* 13. 상세 조리 순서 출력 */

        recipe.instructions.forEach(instruction => {

            const li = document.createElement("li");

            li.textContent = instruction;

            stepsElement.appendChild(li);

        });


        /* 14. 완성된 요리 카드 화면에 추가 */

        recipeResults.appendChild(card);

    });

}


/* 15. 추천 버튼 이벤트 및 화면 이동 */

(() => {

    const recommendButton =
        document.getElementById("recommend-button");

    const resultSection =
        document.getElementById("result-section");

    const resultMessage =
        document.getElementById("result-message");

    const recipeResults =
        document.getElementById("recipe-results");


    /* 추천 결과 영역으로 이동하는 함수 */

    function scrollToResults() {

        resultSection.scrollIntoView({
            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth",
            block: "start"
        });

    }


    /* 16. 요리 추천 버튼 클릭 이벤트 */

    recommendButton.addEventListener("click", () => {


        /* 재료를 입력하지 않은 경우 */

        if (selectedIngredients.length === 0) {

            // 이전 추천 결과 제거
            recipeResults.replaceChildren();

            resultMessage.textContent =
                "냉장고에 있는 재료를 먼저 입력해주세요.";

            resultMessage.className = "error";

            document.getElementById("ingredient-input").focus();

            return;

        }


        /* 17. 추천 알고리즘 실행 */

        const results =
            recommendRecipes(selectedIngredients);


        /* 18. 추천 결과 화면 출력 */

        displayResults(results);


        /* 19. 추천 결과 영역으로 자동 이동 */

        scrollToResults();

    });

})();
