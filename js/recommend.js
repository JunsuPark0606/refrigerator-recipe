
/* ========================================
   냉장고 속 레시피 - 요리 추천 알고리즘
   담당자: 팀원 3
   파일명: js/recommend.js
======================================== */

function recommendRecipes(ingredients) {
    // 입력 검사 및 중복 제거
    const input = new Set(Array.isArray(ingredients) 
        ? ingredients
            .filter(i => typeof i === "string")
            .map(i => i.trim())
            .filter(Boolean) 
        : []);
    if (!input.size) return [];

    // 재료 비교, 일치율 계산 및 정렬
    return recipes
        .filter(r => r.ingredients?.length)
        .map(r => ({...r, matchedIngredients: r.ingredients.filter(i => input.has(i)), missingIngredients: r.ingredients.filter(i => !input.has(i))}))
        .filter(r => r.matchedIngredients.length)
        .map(r => ({...r, matchRate: Math.round(r.matchedIngredients.length / r.ingredients.length * 100)}))
        .sort((a, b) => b.matchRate - a.matchRate);
}