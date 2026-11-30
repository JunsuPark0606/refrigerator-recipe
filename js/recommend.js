
/* ========================================
   냉장고 속 레시피 - 요리 추천 알고리즘
   담당자: 팀원 3
   파일명: js/recommend.js
======================================== */


/* 1. 요리 추천 함수 */

function recommendRecipes(ingredients) {

    // 입력된 재료가 없으면 빈 배열 반환
    if (!Array.isArray(ingredients) ||
        ingredients.length === 0) {

        return [];

    }


    /* 2. 사용자 입력 재료 정리 */

    // 앞뒤 공백 제거 및 중복 재료 제거
    const userIngredients = new Set(
        ingredients
            .map(ingredient => ingredient.trim())
            .filter(ingredient => ingredient !== "")
    );

    if (userIngredients.size === 0) {

        return [];

    }


    /* 3. 추천 결과 저장 배열 */

    const results = [];


    /* 4. 전체 요리 데이터 비교 */

    recipes.forEach(recipe => {

        // 필요 재료가 없는 잘못된 데이터 제외
        if (!Array.isArray(recipe.ingredients) ||
            recipe.ingredients.length === 0) {

            return;

        }

        // 요리에 필요한 재료
        const requiredIngredients = recipe.ingredients;


        /* 5. 일치하는 재료 확인 */

        const matchedIngredients =
            requiredIngredients.filter(ingredient =>

                userIngredients.has(ingredient)

            );


        /* 6. 부족한 재료 확인 */

        const missingIngredients =
            requiredIngredients.filter(ingredient =>

                !userIngredients.has(ingredient)

            );


        /* 7. 일치하는 재료가 없는 요리 제외 */

        if (matchedIngredients.length === 0) {

            return;

        }


        /* 8. 재료 일치율 계산 */

        const matchRate = Math.round(

            (matchedIngredients.length /
                requiredIngredients.length) * 100

        );


        /* 9. 추천 결과 배열에 저장 */

        results.push({

            ...recipe,

            matchRate: matchRate,

            matchedIngredients: matchedIngredients,

            missingIngredients: missingIngredients

        });

    });


    /* 10. 추천 결과 정렬 */

    results.sort((a, b) => {

        // 1순위: 재료 일치율이 높은 요리
        if (a.matchRate !== b.matchRate) {

            return b.matchRate - a.matchRate;

        }

        // 2순위: 부족한 재료가 적은 요리
        if (a.missingIngredients.length !==
            b.missingIngredients.length) {

            return a.missingIngredients.length -
                b.missingIngredients.length;

        }

        // 3순위: 일치하는 재료가 많은 요리
        if (a.matchedIngredients.length !==
            b.matchedIngredients.length) {

            return b.matchedIngredients.length -
                a.matchedIngredients.length;

        }

        // 4순위: 요리 이름 가나다순
        return a.name.localeCompare(b.name, "ko");

    });


    /* 11. 최종 추천 결과 반환 */

    return results;

}
