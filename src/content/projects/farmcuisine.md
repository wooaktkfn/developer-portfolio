---
title: "FarmCuisine · Crop Defense"
description: "플레이어가 작물을 배치하고 성장·판매를 조절해 제한된 생산 슬롯으로 공세를 방어하는 Unity 게임."
type: "게임"
status: "프리릴리스"
focus: "응용 소프트웨어"
tags: ["C#","Unity","Windows","테스트 자동화"]
publication: "approved"
featured: 6
environment: "Windows · Unity 6000.3.14f1"
period: "Crop Defense 11 · 공개 v0.11.0-preview 및 로컬 표본"
outcome: "2차 .NET 10 도메인 검사 성공. 별도 공개 Windows v0.11 Quality Gate는 NEEDS_FIX입니다."
summary:
  - "작물 카드를 밭에 놓았을 때 자원과 배치 상태를 갱신합니다."
  - "성장 진행과 판매 환급을 추적합니다."
  - "포화 시 슬롯당 출격 대기 한 건을 보존합니다."
  - "생산·전투·이벤트 기록을 분리해 실패 원인을 추적합니다."
source: "https://github.com/wooaktkfn/FarmCuisine"
visual: "farm"
contribution:
  role: "개인 프로젝트 · 개발 담당 1인"
  scope:
    - "Unity 게임의 진행과 생산 규칙 개발, Windows 프리릴리스 검증을 담당했습니다."
---
## 사용 흐름

플레이어는 밭에 자원을 써서 작물을 배치하고, 성장 단계와 다음 출격 시간을 보면서 강화·판매를 선택합니다. 적 공세 동안 저장고와 아군 출격 한도를 확인합니다. 위 기존 화면에서 밭, 작물 카드, 성장·판매, 공세 현황을 함께 볼 수 있습니다.

## 생산과 전투의 경계

포인터를 옮기는 미리보기에서 비용을 차감하지 않습니다. 놓는 순간 위치·자금·점유 조건을 확인하고 상태를 바꿉니다. 실행 중에는 밭의 생산 진행을 갱신하며, 아군 출격이 꽉 차면 완료된 작업 한 건을 보존합니다. 공간이 돌아오면 준비 순서와 우선순위에 따라 출격합니다.

## 설계 선택

포화 동안 진행을 계속 누적하면 빈자리에 여러 유닛이 한 번에 몰릴 수 있습니다. 반대로 완료 진행을 버리면 플레이어는 막힌 시간만큼 이중으로 손해를 봅니다. 슬롯당 대기 완료 한 건을 둬 재개 시점과 취소 효과를 검증 가능하게 만들었습니다.

## 검증과 한계

2차 격리 C# 검사는 대기 순서, 성장 진행률, 중복 차감 방지와 환급을 재현했습니다. 공개 v0.11 프리릴리스의 **NEEDS_FIX**는 전체 Windows 후보 운영 지표의 별도 결과입니다. 로컬 Crop Defense 11 규칙 표본과 공개 Git 객체의 동일성은 확인되지 않았습니다. 이번 검토에서는 Unity 호스트 실행을 추가로 확인하지 않았습니다.

[공개 v0.11 프리릴리스 기록](https://github.com/wooaktkfn/FarmCuisine/releases/tag/v0.11.0-preview)
