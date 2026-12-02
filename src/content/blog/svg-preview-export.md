---
title: "SVG 편집 미리보기에서 PNG·GIF로 내보내기"
description: "편집 중인 DOM에서 SVG를 복제한 뒤 프레임별 필터 값을 고정해 출력하는 방식과 그 비용을 살펴봅니다."
tags: ["JavaScript", "SVG", "Canvas"]
publication: "approved"
date: "2026-12-02"
updated: "2026-12-02"
topic: "웹과 그래픽"
project: "svg-filter-playground"
related: ["input-commit-state"]
---
미리보기 DOM과 파일 출력을 같은 SVG에서 만들더라도 편집 상태와 내보내기용 프레임을 분리해야 형식별 차이를 설명할 수 있습니다.

## 문제

SVG 필터 편집기에서 좌우 비교선이나 임시 UI가 보이더라도 내보낸 파일에는 효과를 적용한 그래픽만 남아야 합니다. 애니메이션의 경우 프레임을 읽는 시점에 따라 결과가 달라질 수 있습니다.

## 선택과 트레이드오프

현재 화면을 그대로 캡처하면 구현은 간단하지만 브라우저의 애니메이션 시점과 편집 표시가 결과에 섞입니다. 출력용 SVG를 별도로 만들어 시각을 지정하면 같은 설정으로 프레임 값을 다시 만들 수 있습니다. 이 방식은 미리보기 로직과 내보내기 계산의 규칙이 달라지지 않도록 관리해야 합니다.

## 사례에서 적용한 방식

프로젝트는 SVG를 복제해 편집을 위한 표시와 살아 있는 애니메이션 노드를 정리합니다. SVG 형식은 직렬화한 텍스트를 저장합니다. PNG와 WEBP는 복제한 SVG를 Canvas로 그린 뒤 이미지 Blob을 만듭니다. GIF는 길이와 FPS로 프레임 시각을 계산하고, 픽셀을 프레임별로 양자화해 팔레트 인덱스를 인코더에 넘깁니다.

`feTurbulence`로 만든 노이즈를 `feDisplacementMap`의 변위 입력으로 연결하면 노이즈 채널의 값에 따라 원본 픽셀 샘플의 위치가 바뀝니다. 시드나 주파수를 프레임별로 선택하는 것은 이 변위 입력을 바꾸는 방법입니다.

## 검증과 남은 문제

공개 시연을 Chrome으로 열어 240×100 크기의 PNG와 GIF에 기록된 해상도와 형식을 확인했습니다. GIF는 0.5초와 5 FPS로 시험했습니다. WEBP는 파일 시그니처를 확인했습니다. 동일 설정의 미리보기·GIF 일치 여부, 브라우저별 출력, 프레임 수와 해상도 증가에 따른 인코딩 비용은 추가 검증 항목입니다. 비교 시험에서는 같은 원본, 크기, 출력 배경과 프레임 시각을 고정하는 것이 좋습니다.

[W3C Filter Effects의 feDisplacementMap 정의](https://www.w3.org/TR/filter-effects-1/#feDisplacementMapElement) · [MDN feTurbulence](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feTurbulence)
