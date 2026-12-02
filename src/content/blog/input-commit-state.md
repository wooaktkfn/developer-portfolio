---
title: "드래그 입력에서 미리보기와 상태 변경을 분리하기"
description: "Unity 파종 입력을 예로 들어, 취소 가능한 조작과 자원 차감이 일어나는 경계를 설계합니다."
tags: ["C#", "Unity", "상태 관리"]
publication: "approved"
date: "2026-12-02"
updated: "2026-12-02"
topic: "C#과 시스템 설계"
project: "farmcuisine"
related: ["release-gate-evidence"]
---
당장 화면은 반응해야 하지만 드래그를 취소하면 보유 자원은 그대로여야 합니다. 미리보기와 상태 변경을 나누면 이 조건을 분리해 시험할 수 있습니다.

## 문제

드래그 입력은 여러 프레임에 걸쳐 발생합니다. 카드 위에서 버튼을 누른 순간에는 어떤 밭에 놓을지 알 수 없습니다. 드래그 중에는 위치가 바뀌며, 사용자가 창 밖이나 이미 작물이 있는 밭에서 버튼을 놓을 수도 있습니다.

## 선택과 트레이드오프

시작 시 자원을 예약하면 드래그 중 잔액을 미리 표시할 수 있지만, 실패·취소 경로마다 예약을 정확히 되돌려야 합니다. 확정 시 한 번만 차감하면 상태 변경 지점은 단순해집니다. 그 대신 미리보기에서 유효했던 상태도 확정 직전의 밭과 잔액을 기준으로 다시 판단해야 합니다.

## 사례에서 적용한 방식

Crop Defense 11은 드래그 시작과 해제를 구분하고, 해제된 위치를 밭 좌표로 평가합니다. 파종 실패에는 실패 사유와 전후 자원 값을 기록할 수 있어 취소나 잘못된 위치 인식이 실제 상태 변경을 만들었는지 확인하는 근거가 됩니다. 전투 중 생산, 강화, 판매는 파종 미리보기와 별개로 전개됩니다.

아래는 같은 원리를 주문 수량에 옮긴 독립 예제입니다. 요청 수량이 유효한지 검사하고, 성공했을 때만 재고를 차감합니다.

```csharp
public static bool TryReserve(ref int available, int quantity)
{
    if (quantity <= 0 || quantity > available)
        return false;

    available -= quantity;
    return true;
}
```

## 검증과 남은 문제

입력 검사에서는 성공 경로의 차감, 잘못된 드롭의 잔액 보존, 취소 후 다시 파종하는 경로를 나눠 봅니다. 자동 입력과 기록은 거래의 일관성을 보여줍니다. 드롭 영역의 체감 크기나 지연이 조작을 어렵게 만드는지는 사람의 입력 검증이 필요합니다.

[Unity 6000.3의 MonoBehaviour.Update 문서](https://docs.unity3d.com/6000.3/Documentation/ScriptReference/MonoBehaviour.Update.html)
