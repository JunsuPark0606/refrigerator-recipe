# refrigerator-recipe
냉장고 재료 기반 요리 추천 웹사이트 만들기.

# 냉장고 재료 기반 요리 추천 웹사이트

## 1. 프로젝트 소개

사용자가 냉장고에 보유한 식재료를 입력하면,
입력된 재료와 요리별 필요 재료를 비교하여
만들 수 있는 요리를 추천하는 웹사이트이다.

재료 일치율을 계산하여 일치율이 높은 요리부터
보여주며, 부족한 재료와 상세 조리 방법을 제공한다.

## 2. 주요 기능

- 냉장고 재료 입력 및 추가
- 입력한 재료 삭제 및 전체 초기화
- 중복 재료 입력 방지
- 입력된 재료와 요리 데이터 비교
- 재료 일치율 계산
- 일치율에 따른 추천 요리 정렬
- 부족한 재료 표시
- 추천 요리 사진 및 상세 레시피 제공

## 3. 사용 기술

- HTML5: 웹사이트 기본 구조
- CSS3: 웹사이트 디자인
- JavaScript: 웹사이트 기능 구현
- Git/GitHub: 버전 관리 및 협업
- GitHub Pages: 웹사이트 배포
- Visual Studio Code: 코드 작성

## 4. 팀원별 역할

| 담당자 | 담당 업무 | 담당 파일 |
|---|---|---|
| 팀장(박준수) | 전체 구조, 공통 디자인, 코드 통합 | index.html, style.css, README.md |
| 팀원 1(오경민) | 재료 입력 및 삭제 기능 | css/input.css, js/input.js |
| 팀원 2(이재우) | 요리 데이터 및 이미지 관리 | js/recipes.js, images/ |
| 팀원 3(조성재) | 요리 추천 알고리즘 | js/recommend.js |
| 팀원 4(우승희) | 추천 결과 및 상세 레시피 출력 | css/result.css, js/result.js |

## 5. 프로젝트 파일 구조

```text
refrigerator-recipe/
├── README.md
├── index.html
├── style.css
├── css/
│   ├── input.css
│   └── result.css
├── js/
│   ├── input.js
│   ├── recipes.js
│   ├── recommend.js
│   └── result.js
└── images/
    ├── egg-rice.jpg
    └── kimchi-rice.jpg
```

## 6. 브랜치 사용 규칙

| 담당자 | 브랜치 이름 |
|---|---|
| 팀장 | main, feature/style |
| 팀원 1 | feature/input |
| 팀원 2 | feature/recipes |
| 팀원 3 | feature/recommend |
| 팀원 4 | feature/result |

- main 브랜치는 최종 코드 관리용으로 사용한다.
- 각 팀원은 자신의 작업용 브랜치를 생성한다.
- main 브랜치에 직접 Push하지 않는다.
- 작업 완료 후 Pull Request를 생성한다.
- 팀장이 코드를 검토한 후 main에 병합한다.
- 다른 팀원의 담당 파일은 임의로 수정하지 않는다.
- HTML 구조 변경이 필요한 경우 팀장과 협의한다.

## 7. 공통 코드 작성 규칙

- HTML에 지정된 ID와 class 이름을 유지한다.
- 지정된 변수명과 함수명을 임의로 변경하지 않는다.
- 각자 담당하는 CSS와 JS 파일에 코드를 작성한다.
- 들여쓰기는 공백 4칸으로 통일한다.
- 변수명과 함수명은 camelCase 방식을 사용한다.
- HTML ID와 CSS class는 kebab-case 방식을 사용한다.
- 변수는 const 또는 let을 사용한다.
- 주요 기능에는 설명 주석을 작성한다.
- 파일 경로는 상대 경로를 사용한다.
- 별도의 외부 라이브러리 없이 구현한다.
- JavaScript 파일을 module 방식으로 변경하지 않는다.
- 공통 변수와 함수는 중복 선언하지 않는다.

예시:

```javascript
const selectedIngredients = [];

function recommendRecipes(ingredients) {
    // 추천 알고리즘
}
```

```css
.ingredient-item {
    padding: 10px;
}
```

## 8. JavaScript 공통 변수 및 함수

| 변수 또는 함수 | 담당자 | 역할 |
|---|---|---|
| selectedIngredients | 팀원 1 | 사용자가 입력한 재료 배열 |
| recipes | 팀원 2 | 전체 요리 데이터 배열 |
| recommendRecipes(ingredients) | 팀원 3 | 추천 결과 계산 및 배열 반환 |
| displayResults(results) | 팀원 4 | 추천 결과 화면 출력 |

위 변수명과 함수명은 모든 팀원이 동일하게 사용한다.

## 9. 팀장: 전체 구조 및 공통 디자인

담당 파일:
- index.html
- style.css
- README.md

세부 작업:
- 전체 HTML 구조 작성
- 헤더 및 메뉴 디자인
- 웹사이트 배경 및 글꼴 설정
- 전체 페이지 레이아웃 설정
- 추천 버튼 디자인
- 이용 방법 영역 디자인
- 하단 footer 디자인
- 모바일 화면 대응
- 팀원별 코드 검토 및 병합
- 최종 웹사이트 테스트 및 배포

HTML에 연결된 CSS 및 JavaScript 파일의
이름과 경로는 유지한다.

## 10. 팀원 1: 재료 입력 기능

담당 파일:
- css/input.css
- js/input.js

### 구현 기능

- 재료 입력
- 추가 버튼을 통한 재료 추가
- Enter 키를 통한 재료 추가
- 중복 재료 입력 방지
- 빈 문자열 입력 방지
- 입력된 재료 목록 표시
- 개별 재료 삭제
- 전체 재료 삭제
- 입력된 재료 개수 표시
- 재료 입력 영역 디자인

### 사용할 HTML 요소

| ID 또는 class | 역할 |
|---|---|
| #input-section | 재료 입력 전체 영역 |
| #ingredient-form | 재료 입력 양식 |
| #ingredient-input | 재료 입력창 |
| #add-button | 재료 추가 버튼 |
| #ingredient-list | 재료 목록 |
| #ingredient-count | 재료 개수 |
| #ingredient-empty | 재료가 없을 때 안내 |
| #clear-button | 전체 삭제 버튼 |
| #input-message | 입력 관련 안내 메시지 |
| #ingredient-template | 재료 목록 템플릿 |
| .ingredient-item | 개별 재료 항목 |
| .ingredient-name | 재료 이름 |
| .delete-button | 개별 재료 삭제 버튼 |

### 공통 변수

```javascript
const selectedIngredients = [];
```

사용자가 입력한 재료는 반드시 위 배열에 저장한다.

저장 예시:

```javascript
["계란", "밥", "양파", "대파"]
```

재료 앞뒤의 공백은 trim()을 이용해 제거한다.

재료 삭제 시 화면뿐만 아니라 배열에서도 삭제한다.

전체 삭제 시 배열을 비운다.

재료를 추가하거나 삭제할 때마다 목록과 개수를 갱신한다.

form의 submit 이벤트에서는 preventDefault()를
사용하여 페이지 새로고침을 방지한다.

## 11. 팀원 2: 요리 데이터 구축

담당 파일:
- js/recipes.js
- images/

### 구현 기능

- 요리 데이터 20~30개 작성
- 요리 이름 저장
- 요리별 필요 재료 작성
- 상세 조리 순서 작성
- 요리 사진 수집 및 저장

### 요리 데이터 형식

모든 요리 데이터는 아래 형식을 따른다.

```javascript
const recipes = [
    {
        name: "계란볶음밥",
        ingredients: [
            "계란",
            "밥",
            "대파",
            "양파"
        ],
        image: "images/egg-rice.jpg",
        instructions: [
            "대파와 양파를 잘게 썬다.",
            "팬에 기름을 두르고 대파를 볶는다.",
            "계란을 넣고 볶는다.",
            "밥과 양파를 넣고 함께 볶는다."
        ]
    },
    {
        name: "김치볶음밥",
        ingredients: [
            "김치",
            "밥",
            "계란",
            "대파",
            "양파"
        ],
        image: "images/kimchi-rice.jpg",
        instructions: [
            "김치와 대파를 잘게 썬다.",
            "팬에 김치와 대파를 넣고 볶는다.",
            "밥을 넣고 함께 볶는다.",
            "계란 프라이를 올린다."
        ]
    }
];
```

### 데이터 작성 규칙

- name: 요리 이름 (문자열)
- ingredients: 필요 재료 (문자열 배열)
- image: 이미지 경로 (문자열)
- instructions: 조리 순서 (문자열 배열)

위 속성 이름을 변경하지 않는다.

요리마다 필요 재료를 최소 1개 이상 작성한다.
동일한 재료를 중복 등록하지 않는다.

재료 이름은 가능한 한 통일한다.

예:
- 달걀 → 계란
- 돼지 고기 → 돼지고기
- 파 → 대파

조리 순서는 배열에 순서대로 저장한다.

이미지 파일명은 영어 소문자와 하이픈을 사용한다.

예:
- egg-rice.jpg
- kimchi-soup.jpg
- potato-pancake.jpg

이미지가 없는 경우 image를 빈 문자열로 설정한다.

사용 권한이 있는 이미지만 사용하고 필요한 경우
이미지의 출처와 라이선스를 기록한다.

소금, 식용유 등 기본 양념은 보유하고 있다고
가정하여 추천용 재료 목록에서 제외할 수 있다.
이 기준은 모든 요리 데이터에 동일하게 적용한다.

## 12. 팀원 3: 요리 추천 알고리즘

담당 파일:
- js/recommend.js

### 구현 기능

- 입력 재료와 요리별 필요 재료 비교
- 일치하는 재료 확인
- 부족한 재료 확인
- 재료 일치율 계산
- 일치하는 재료가 없는 요리 제외
- 재료 일치율 내림차순 정렬

### 공통 함수

```javascript
function recommendRecipes(ingredients) {
    // 추천 알고리즘 작성
    // 추천 결과 배열 반환
}
```

ingredients에는 팀원 1이 작성한
selectedIngredients 배열이 전달된다.

요리 데이터는 팀원 2가 작성한 recipes 배열을 사용한다.

### 재료 일치율 계산

재료 일치율(%) =
(일치하는 재료 수 / 전체 필요 재료 수) × 100

예시:

사용자가 입력한 재료:
계란, 밥, 대파, 양파

김치볶음밥에 필요한 재료:
계란, 밥, 대파, 양파, 김치

일치하는 재료 수: 4개
전체 필요 재료 수: 5개
부족한 재료: 김치

재료 일치율: 80%

### 반환 데이터 형식

추천 결과는 반드시 배열로 반환한다.

```javascript
[
    {
        name: "김치볶음밥",
        ingredients: [
            "김치",
            "밥",
            "계란",
            "대파",
            "양파"
        ],
        image: "images/kimchi-rice.jpg",
        instructions: [
            "김치를 잘게 썬다.",
            "밥과 김치를 함께 볶는다."
        ],
        matchRate: 80,
        matchedIngredients: [
            "계란",
            "밥",
            "대파",
            "양파"
        ],
        missingIngredients: [
            "김치"
        ]
    }
]
```

### 알고리즘 작성 규칙

- matchRate는 0~100 사이의 숫자로 저장한다.
- matchRate는 정수로 반올림한다.
- matchedIngredients는 일치하는 재료 배열이다.
- missingIngredients는 부족한 재료 배열이다.
- 부족한 재료가 없으면 빈 배열 []을 저장한다.
- 일치하는 재료가 없는 요리는 추천하지 않는다.
- 입력 재료가 없으면 빈 배열 []을 반환한다.
- 추천 결과가 없으면 빈 배열 []을 반환한다.
- 일치율이 높은 요리부터 정렬한다.
- 원본 recipes 배열을 직접 변경하지 않는다.
- 화면 출력 기능은 result.js에서 담당한다.

## 13. 팀원 4: 추천 결과 출력

담당 파일:
- css/result.css
- js/result.js

### 구현 기능

- 요리 추천 버튼 클릭 이벤트 처리
- 추천 알고리즘 함수 호출
- 추천 요리 목록 출력
- 요리 이미지 출력
- 재료 일치율 표시
- 일치하는 재료 표시
- 부족한 재료 표시
- 상세 조리 방법 출력
- 추천 결과 영역 디자인

### 사용할 HTML 요소

| ID 또는 class | 역할 |
|---|---|
| #recommend-button | 요리 추천 버튼 |
| #result-section | 추천 결과 전체 영역 |
| #recipe-results | 추천 요리 출력 영역 |
| #result-message | 결과 안내 메시지 |
| #recipe-template | 요리 카드 템플릿 |
| .recipe-card | 개별 요리 카드 |
| .recipe-image | 요리 이미지 |
| .recipe-content | 요리 정보 영역 |
| .recipe-name | 요리 이름 |
| .match-rate | 재료 일치율 |
| .matched-ingredients | 일치하는 재료 |
| .missing-ingredients | 부족한 재료 |
| .recipe-details | 상세 레시피 |
| .required-ingredients | 전체 필요 재료 |
| .recipe-steps | 상세 조리 순서 |

### 공통 함수

```javascript
function displayResults(results) {
    // 추천 결과 화면 출력
}
```

팀원 3이 반환한 추천 결과 배열을
results로 전달받아 화면에 출력한다.

### 추천 버튼 연결 코드

```javascript
document.getElementById("recommend-button")
    .addEventListener("click", function () {
        const results =
            recommendRecipes(selectedIngredients);

        displayResults(results);
    });
```

위 이벤트는 result.js에서만 작성한다.

### 결과 출력 규칙

- 추천 버튼을 다시 누르면 이전 결과를 제거한다.
- HTML의 recipe-template을 복제하여 사용한다.
- 요리 이름과 재료 이름 등은 textContent로 출력한다.
- 재료 일치율에는 % 기호를 붙여 표시한다.
- 부족한 재료가 없으면 "없음"으로 표시한다.
- 이미지가 없으면 이미지 영역을 숨긴다.
- 이미지가 존재하면 hidden 속성을 해제한다.
- 상세 조리 방법은 순서대로 출력한다.
- 재료가 입력되지 않은 경우 안내 메시지를 출력한다.
- 추천 결과가 없는 경우 안내 메시지를 출력한다.

## 14. CSS 작성 규칙

style.css:
- 전체 배경
- 공통 글꼴
- 전체 레이아웃
- 헤더 및 메뉴
- 추천 버튼
- 이용 방법
- footer

input.css:
- 재료 입력창
- 재료 추가 버튼
- 재료 목록
- 삭제 버튼
- 재료 입력 영역

result.css:
- 추천 결과 레이아웃
- 요리 카드
- 요리 이미지
- 재료 일치율
- 부족한 재료
- 상세 레시피

다른 팀원의 영역에 영향을 주지 않도록
CSS 선택자의 적용 범위를 제한한다.

올바른 예시:

```css
.input-section button {
    border-radius: 8px;
}
```

```css
.result-section .recipe-card {
    padding: 20px;
}
```

주의해야 할 예시:

```css
button {
    background-color: red;
}
```

위와 같이 작성하면 다른 영역의 버튼까지
영향을 받을 수 있으므로 공통 CSS를 제외하고는
사용하지 않는다.

## 15. GitHub 협업 방법

### 1) 저장소 복제

```bash
git clone 저장소주소
```

### 2) 프로젝트 폴더 이동

```bash
cd 저장소이름
```

### 3) 최신 main 코드 가져오기

```bash
git switch main
git pull origin main
```

### 4) 개인 작업용 브랜치 생성

팀원 1 예시:

```bash
git switch feature/input
```

팀원 2:

```bash
git switch feature/recipes
```

팀원 3:

```bash
git switch feature/recommend
```

팀원 4:

```bash
git switch feature/result
```

### 5) VS Code 실행 및 담당 파일 수정

```bash
code .
```

### 6) 작업 내용 확인

```bash
git status
```

### 7) 담당 파일 스테이징

팀원 1 예시:

```bash
git add css/input.css js/input.js
```

### 8) 커밋

```bash
git commit -m "feat: 재료 입력 기능 구현"
```

### 9) 개인 브랜치에 업로드

```bash
git push -u origin feature/input
```

### 10) Pull Request 생성

- GitHub 저장소에 접속한다.
- Pull requests 메뉴를 선택한다.
- New pull request를 선택한다.
- base 브랜치는 main으로 설정한다.
- compare 브랜치는 자신의 브랜치로 설정한다.
- 작업 내용과 테스트 결과를 작성한다.
- 팀장에게 병합을 요청한다.

이미 작업용 브랜치를 생성했다면
git switch -c를 다시 사용하지 않는다.

작업용 브랜치에 최신 main 코드를 반영하려면
작업 내용을 먼저 커밋한 후 다음 명령어를 사용한다.

```bash
git fetch origin
git merge origin/main
```

충돌 발생 시 임의로 다른 팀원의 코드를
삭제하지 말고 팀장과 협의한다.

## 16. 커밋 메시지 작성 규칙

| 유형 | 의미 |
|---|---|
| feat | 새로운 기능 추가 |
| fix | 오류 수정 |
| style | 디자인 변경 |
| docs | 문서 작성 및 수정 |
| refactor | 기존 코드 구조 개선 |
| test | 테스트 추가 및 수정 |
| chore | 기타 설정 및 파일 관리 |

작성 예시:

```text
feat: 재료 입력 기능 구현
feat: 요리 데이터 20개 추가
feat: 재료 일치율 계산 기능 구현
feat: 추천 결과 출력 기능 구현
style: 요리 카드 디자인 수정
fix: 중복 재료 입력 오류 수정
docs: README 협업 규칙 작성
```

## 17. GitHub Projects 사용 규칙

Todo:
아직 시작하지 않은 작업

In Progress:
현재 진행 중인 작업

Done:
구현 및 검토가 완료된 작업

- 자신에게 배정된 작업을 확인한다.
- 작업을 시작하면 In Progress로 이동한다.
- 작업 완료 후 Pull Request를 생성한다.
- 팀장의 검토 및 병합이 끝나면 Done으로 이동한다.

## 18. 팀원 간 협업 규칙

- 각자 담당 파일만 수정한다.
- 공통 변수명과 함수명을 변경하지 않는다.
- HTML ID 및 class 변경이 필요하면 팀장과 협의한다.
- 요리 데이터의 형식을 임의로 변경하지 않는다.
- 오류 발생 시 팀원들에게 공유한다.
- 코드를 병합하기 전에 담당 기능을 테스트한다.
- 다른 팀원의 작업이 완료되지 않았다면
  임시 데이터를 이용해 독립적으로 테스트한다.
- 임시 테스트용 데이터와 중복 선언은 병합 전에 제거한다.
- 작업이 완료되면 Pull Request를 생성한다.

## 19. 최종 테스트 항목

- [ ] 재료 추가 기능
- [ ] Enter 키 입력 기능
- [ ] 중복 재료 입력 방지
- [ ] 빈 재료 입력 방지
- [ ] 개별 재료 삭제 기능
- [ ] 전체 재료 삭제 기능
- [ ] 재료 개수 표시
- [ ] 요리 추천 기능
- [ ] 재료 일치율 계산
- [ ] 추천 요리 정렬
- [ ] 부족한 재료 표시
- [ ] 요리 이미지 출력
- [ ] 상세 레시피 출력
- [ ] 재료가 없는 경우 오류 방지
- [ ] 추천 결과가 없는 경우 오류 방지
- [ ] 반복 추천 시 결과 중복 방지
- [ ] 모바일 화면 대응
- [ ] JavaScript 콘솔 오류 확인
- [ ] GitHub Pages 배포 및 실행 확인

## 20. 최종 목표

모든 팀원이 독립적으로 담당 기능을 구현하고
GitHub의 브랜치 및 Pull Request 기능을 활용하여
하나의 완성된 요리 추천 웹사이트를 제작한다.



## 팀 프로젝트 소감

| 이름 | 프로젝트 소감 |
| :---: | :--- |
| 박준수 | 웹사이트 제작에 필요한 HTML, CSS, JavaScript의 역할과 각 파일이 서로 연결되어 작동하는 원리를 이해할 수 있었다. GitHub의 Branch, Commit, Pull Request, Merge 등의 기능을 활용하는 데 어려움이 있었지만, 실제로 팀원들과 협업하면서 각 기능의 필요성과 사용 방법을 익힐 수 있었다. 또한 팀원들이 각자 작성한 코드를 검토하고 하나의 웹사이트로 통합하는 과정에서 개별 기능의 완성도뿐만 아니라 전체 프로그램의 호환성과 안정성을 고려해야 한다는 점을 배웠다. |
| 오경민 | |
| 이재우 | 직접 프로젝트로 홈페이지를 만들어 보니 웹페이지 제작에서 많은 부분을 깨닫게 되었고, 협업 과정에서 중요한 배움을 얻은 것 같다. 코드를 입력해 나가는 과정에서 하나만 잘못 입력해도 테스트 과정에서 오류가 발생해 힘들었지만, 좋은 팀원들 덕분에 무사히 마칠 수 있었던 것 같다. |
| 조성재 | 이런 웹사이트를 만드는 활동은 처음이라 막막했지만, 교수님의 수업과 AI의 도움을 받아 조금씩 해 나갈 수 있었다. 또한 내가 맡은 부분을 살펴보고 수정하면서 웹사이트가 어떤 방식으로 동작하는지 조금씩 이해할 수 있었다. GitHub로 팀원들과 협업하는 과정이 가장 인상 깊었고, 수업에서 배웠던 브랜치와 커밋을 직접 사용해 보니 각각이 언제 필요한지 이해하기 쉬웠다. 팀원들이 각자 맡은 부분을 작업하고 하나의 웹사이트로 합쳐 가는 과정이 재미있었으며, 다음에도 GitHub를 통해 프로그래밍을 해 보고 싶다는 생각이 들었다. |
| 우승희 | 이번 팀 프로젝트에서 나는 추천 결과를 화면에 출력하는 부분을 맡았다. 처음에는 GitHub를 거의 사용해 본 적이 없어서 무엇부터 해야 할지 몰랐다. 그래서 내 코드가 다른 팀원의 코드와 어떻게 이어지는지부터 하나씩 확인했다. 직접 해 보니 HTML, CSS, JavaScript 중 하나만 어긋나도 화면이 제대로 나오지 않아 서로 맞춰야 할 것이 생각보다 많다는 것을 느꼈다. 가장 크게 남은 것은 GitHub 협업을 직접 경험했다는 점이다. 내 브랜치에서 작업하고 Pull Request로 검토받은 뒤 병합하는 과정이 처음에는 번거로웠다. 하지만 여러 명이 서로의 코드를 덮어쓰지 않으려면 꼭 필요한 과정이라는 것을 알게 되었다. 다음 협업 프로젝트에서는 Git을 더 익숙하게 사용할 수 있을 것 같다. |

