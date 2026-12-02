---
title: "Revit 애드인의 .NET 대상, 빌드와 로드 검증을 분리하기"
description: "호스트 버전별로 실행 환경을 기록하고, 빌드 성공과 실제 호스트 로드에 필요한 증거를 구분합니다."
tags: ["C#",".NET","Revit API"]
publication: "approved"
date: "2026-12-02"
topic: "C#과 시스템 설계"
related: ["installer-version-policy"]
---
같은 명령을 여러 Revit 버전에서 제공한다고 가정합니다. 대상 프레임워크를 정확히 맞춰도 애드인 등록이나 의존성 해석이 실패할 수 있습니다. 지원 상태를 판단하려면 컴파일, 로드, 명령 실행을 각각 기록해야 합니다.

## 지원표의 각 행에 남길 항목

| 증거 | 확인할 질문 |
| --- | --- |
| 빌드 대상과 SDK | 컴파일한 API와 런타임이 해당 호스트와 맞는가? |
| 등록과 로드 | 실제 호스트가 진입점과 의존성을 찾는가? |
| 명령 스모크 | 작은 테스트 모델에서 메뉴 진입과 결과가 예상과 같은가? |
| 실패 입력 | 명령이 요구하는 선택이나 모델 상태가 없을 때 어떻게 끝나는가? |

Autodesk의 .NET 8 마이그레이션 가이드는 호스트 런타임 전환에 맞춘 프로젝트 대상 설정을 설명합니다. 공통 계산을 별도 라이브러리로 분리한다면 공통 API 표면을 낮게 유지할 수 있습니다. 대신 호스트 객체가 공통 계층으로 넘어가지 않도록 입력과 출력의 계약을 정의해야 합니다.

## 증거를 기록하는 단위

행에는 호스트 버전, 대상 프레임워크, 시험 자료, 실행 단계, 관측 결과를 함께 남깁니다. CI의 컴파일 성공은 빌드 칸에, 테스트 모델을 연 뒤 명령이 실행된 증거는 호스트 칸에 기록합니다. 런타임 로드를 실행하지 않은 행에는 미실행을 표시합니다.

[Autodesk Revit .NET 8 마이그레이션 가이드](https://help.autodesk.com/cloudhelp/2026/ENU/Revit-API/files/Revit_API_Developers_Guide/Introduction/Getting_Started/Using_the_Autodesk_Revit_API/Revit_API_Revit_API_Developers_Guide_Introduction_Getting_Started_Using_the_Autodesk_Revit_API_NET8_Update_html.html) · [Microsoft .NET Standard](https://learn.microsoft.com/en-us/dotnet/standard/net-standard)

