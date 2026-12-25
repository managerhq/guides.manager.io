---
title: "Manager 설치하고 비즈니스 만들기"
navTitle: "설치하고 비즈니스 만들기"
description: "데스크톱 에디션을 내려받아 설치하고, 첫 비즈니스를 만들고, 그 세부 정보를 입력합니다."
sourceHash: "33e4dbfb909d"
---
이 가이드는 무료 데스크톱 에디션을 기준으로 설명합니다. 클라우드 에디션이나 서버 에디션을 사용한다면 [비즈니스 만들기](#create-a-business)로 건너뛰세요. 거기서부터는 모든 내용이 같습니다.

## 내려받기와 설치

1. [www.manager.io/download](https://www.manager.io/download/)로 이동합니다.
2. 사용하는 컴퓨터에 맞는 파일을 내려받아 엽니다.

| 시스템 | 요구 사항 | 파일 |
|---|---|---|
| Windows | Windows 10(64비트) 이상 | `Manager-x64.appx` |
| macOS | macOS 12 이상 | Apple Silicon은 `Manager-arm64.dmg`, Intel은 `Manager-x64.dmg` |
| Linux | Ubuntu 20.04, Fedora 38 이상(64비트) | `Manager-x86_64.AppImage` |

사용하는 데 계정, 라이선스 키, 인터넷 연결은 필요하지 않습니다.

## 비즈니스 만들기

Manager를 열면 `Businesses` 화면이 나타납니다. Manager에 보관 중인 모든 비즈니스가 여기에 나열됩니다. 처음에는 비어 있습니다.

1. `Add Business` 버튼을 클릭한 다음 `Create New Business` 항목을 클릭합니다.
2. `Business Name` 필드에 이름을 입력합니다.
3. `Create New Business` 버튼을 클릭합니다.

Manager가 새 비즈니스를 엽니다. 왼쪽에 세로로 `Summary`, `Journal Entries`, `Reports`, `Settings` 네 개의 탭이 있습니다.

::: tip 비즈니스 하나인가요, 여러 개인가요?
Manager에서 “비즈니스”는 장부 한 벌을 뜻합니다. 별개의 법인 두 곳을 운영한다면 비즈니스를 두 개 만드세요. 한 법인에 지점이나 사업 활동이 여러 개 있다면 비즈니스를 하나 만들고 [부문](/accountants/divisions-and-projects/)을 사용하세요.
:::

## 비즈니스 세부 정보 입력하기

1. `Settings` 탭으로 이동합니다.
2. `Business Details` 항목을 클릭합니다.
3. 이름과 주소를 입력합니다. 이 내용은 송장과 그 밖의 문서 맨 위에 인쇄됩니다.
4. 로고를 추가하려면 `Image` 필드를 사용합니다.
5. `Update` 버튼을 클릭합니다.

`Address` 필드는 하나의 입력란이며, 입력한 그대로 인쇄됩니다. 고객이 알아야 할 내용을 모두 여기에 적으세요. 우편 주소, 전화번호, 이메일 주소 등입니다. 사업자등록번호나 법인등록번호도 여기에 적을 수 있고, `Business Details` 화면에 배치한 [사용자 정의 필드](/customize/custom-fields/)에 적을 수도 있습니다.

::: note 두 개의 이름
비즈니스에는 이름이 두 개 있습니다. 비즈니스를 만들 때 입력한 이름은 파일 이름이 되고 `Businesses` 화면에 표시됩니다. `Business Details` 화면의 `Business Name` 필드에 입력한 이름은 송장과 보고서에 인쇄됩니다. 두 이름은 달라도 됩니다. 목록에는 짧은 이름을, 문서에는 정식 상호를 쓸 수 있습니다. `Business Name` 필드를 비워 두면 문서에는 첫 번째 이름이 표시됩니다.
:::

## 통화와 형식 설정하기

계속해서 `Settings` 탭에서 설정합니다.

- `Currencies` → `Base Currency`: 코드(예: USD), 이름, 기호를 입력합니다. 기준통화는 보고서에 쓰이는 통화입니다. 거래를 입력하기 전에 설정하세요.
- `Date & Number Format`: 날짜, 시간, 숫자를 표시하는 방식과, 날짜를 고르는 달력에서 한 주가 시작되는 요일을 선택합니다. 이 형식은 이 비즈니스에만 적용됩니다. 다른 비즈니스에서는 다른 형식을 쓸 수 있습니다.

둘 이상의 통화로 거래한다면 나중에 [다중 통화](/currencies/how-it-works/)를 읽어 보세요. 지금은 필요하지 않습니다.

## 데이터는 작업하는 대로 저장됩니다

비즈니스 전체를 저장하는 버튼은 따로 없습니다. 양식에서 `Create` 또는 `Update` 버튼을 클릭할 때마다 변경 내용이 디스크에 기록됩니다.

비즈니스 하나는 파일 하나이며, 파일 이름은 비즈니스 이름에 확장자 `.manager`가 붙은 형태입니다. 데스크톱 에디션에서는 이 파일들이 문서 폴더 안의 `Manager.io` 폴더에 있습니다. 파일을 안전하게 지키려면 백업을 만드세요. [백업과 복원](/admin/backup/)을 참조하세요.

## 다음 단계

- [화면 둘러보기](/start/tour/)
- [탭 선택하기](/start/tabs/)
- [첫 거래 기록하기](/start/first-transactions/)
- [테스트 비즈니스에서 연습하기](/start/practice-business/)
