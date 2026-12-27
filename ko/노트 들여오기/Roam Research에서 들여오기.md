---
permalink: import/roam
aliases:
  - Roam Research에서 노트 가져오기
cssclasses:
  - soft-embed
---
Obsidian을 사용하면 [[들여오기|들여오기 플러그인]]을 사용하여 Roam Research에서 노트를 쉽게 마이그레이션할 수 있어요. Roam 데이터를 Obsidian 및 다른 많은 앱에서 사용할 수 있는 내구성 있는 Markdown 파일로 변환해요.

## Roam Research에서 데이터 내보내기

1. Roam Research에서 오른쪽 상단의 **더 많은 작업** (`•••`)을 클릭한 다음 **모두 내보내기**를 선택해요.
   
   ![[Roam-exporting.png#interface]]
2. **내보내기 서식**에서 "JSON"을 선택한 다음 **모두 내보내기**를 선택하여 노트가 담긴 압축 파일을 다운로드해요.

## Roam Research 데이터를 Obsidian으로 들여오기

공식 Obsidian [[들여오기]] 플러그인이 필요하며, 이를 [여기에서 설치](obsidian://show-plugin?id=obsidian-importer)할 수 있어요.

1. **[[설정]]**을 열어요.
2. **커뮤니티 플러그인**으로 이동하고 [들여오기를 설치](obsidian://show-plugin?id=obsidian-importer)해요.
3. 들여오기 플러그인을 활성화해요.
4. 설정이나 [[명령어 팔레트]]에서 들여오기 플러그인을 열어요.
5. **파일 서식**에서 **Roam Research (.json)**을 선택해요.
6. `.json` 파일의 위치를 선택해요.
7. **출력 폴더**에서 파일을 가져올 위치를 선택해요.
8. 첨부 파일도 가져오려면 **모든 첨부 파일 다운로드**를 활성화해요.
9. **가져오기**를 선택하여 생성된 템플릿을 검토하고 내 페이지에서 가져온 예시를 미리 봐요.
10. **가져오기**를 다시 선택하고 가져오기가 완료될 때까지 기다려요.

![[Roam-Importer-importing.png]]

## 템플릿

[[임포터 템플릿]]을 사용하여 Roam Research 데이터를 들여오는 방식을 원하는 대로 설정할 수 있어요.

![[임포터 템플릿#변수]]
