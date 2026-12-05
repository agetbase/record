---
layout: post
title: "햄버거 클릭하면 토스트가 나오게 해 주세요"
subtitle: "배고픈 사람이 지은 듯한 UI 요소의 명칭에 대한 이유를 살펴봅니다."
date: "2026년 12월 5일"
blog: true
text: true
author: "Gyung Sung"
post-header: true
intro-img: "ui-component-naming-origin/img/hamburger.png"
header-img: "img/hamburger.png"
comments: true
order: 15
---

## 작성 배경

지금까지 개발자로 일해 오며 들어왔던 명칭 중에 꽤 흥미로운 것들이 떠올라, 이번 기회에 정리해 보기로 했다.

FE 업무 간에는 제품 디자이너님과 시안에 대해 소통이 잦다. 이때 [사내 디자인 시스템](https://vapor-ui.goorm.io/), [MUI Components](https://mui.com/material-ui/all-components/), [Material Design 3](https://m3.material.io/components), [shadcn](https://ui.shadcn.com/docs/components), [Google Fonts](https://fonts.google.com/icons) 등에서 정의된 컴포넌트 및 아이콘 이름들을 인용하는 경우가 많다.

<br />

## 알아보기

### Breadcrumb

기근이 든 집에서는 입이 둘만 줄어도 살 만하다는 계산이 섰다. 나무꾼의 아내는 남편을 설득해 헨젤과 그레텔을 숲 깊숙이 데려가 두고 오게 했다. 집으로 돌아가는 길을 잊지 않으려 헨젤은 흰 빵 조각을 길 위에 떨어뜨렸다고 한다. 동화 속에서 그 조각은 새들이 쪼아 먹었고, 아이들은 결국 길을 잃는다.

지금 내가 서 있는 곳이 사이트라는 숲의 어디쯤인지, 링크를 한 줄의 경로로 보여 주는 이것을 사람들은 Breadcrumb이라 부른다. 검색으로 깊은 페이지에 떨어진 사람이 홈까지 다시 헤매지 않게 하려는 장치다.

![breadcrumb](img/breadcrumb.jpg){: width="100%"}

<figcaption>
  <a href="https://wheatonwood.com/wp-content/uploads/2024/02/1881-breadcrumbs-of-hansel-gretel-from-the-fairy-tales-of-the-brothers-grim-1881-heirich-merte.jpeg" target="_blank">Heinrich Merté, <i>The Fairy Tales of the Brothers Grimm</i>, 1881</a>
</figcaption>

<div class="ui-demo">
  <div class="ui-demo-breadcrumb" data-breadcrumb>
    <a href="{{ '/' | relative_url }}">홈</a><span class="sep">/</span>
    <a href="{{ '/blog' | relative_url }}">블로그</a><span class="sep">/</span>
    <span class="current">햄버거 클릭하면 토스트가 나오게 해 주세요</span>
  </div>
</div>

<figcaption>상위 경로 클릭 시 해당 위치로 이동</figcaption>

- [MUI Breadcrumbs](https://mui.com/material-ui/react-breadcrumbs/){:target="\_blank"}
- [shadcn Breadcrumb](https://ui.shadcn.com/docs/components/breadcrumb){:target="\_blank"}
- [Vapor UI Breadcrumb](https://vapor-ui.goorm.io/docs/components/breadcrumb){:target="\_blank"}

<br />

### Toast

토스터에서 빵이 짧게 튀어 올랐다가 사그라지듯, 화면 한구석에도 잠깐 나타났다가 사라지는 알림 UI이다.

<div class="ui-demo-split">
<div class="ui-demo">
  <div class="ui-demo-actions">
    <button type="button" class="ui-demo-btn" data-toast-btn>저장하기</button>
  </div>
  <div class="ui-demo-toast-stage">
    <div class="ui-demo-toaster-wrap">
      <img class="ui-demo-toast" data-toast src="img/toast-slice.png" alt="" width="176" height="161">
      <div class="ui-demo-toaster">
        <div class="ui-demo-toaster-top">
          <span></span>
        </div>
        <div class="ui-demo-toaster-lever"></div>
        <div class="ui-demo-toaster-timer" aria-hidden="true">
          <span class="ui-demo-toaster-timer-knob"></span>
        </div>
      </div>
      <span class="ui-demo-toaster-lever-knob"></span>
    </div>
  </div>
</div>
<div class="ui-demo">
  <div class="ui-demo-actions">
    <button type="button" class="ui-demo-btn" data-ui-toast-btn>저장하기</button>
  </div>
  <div class="ui-demo-ui-toast-stage">
    <div class="ui-demo-ui-toast" data-ui-toast>저장되었습니다</div>
  </div>
</div>
</div>

<figcaption>버튼을 누르면 알림이 나타났다가 사라진다</figcaption>

- [Windows Messenger, Coordinating Toast Pop-ups](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/winmessenger/im-toast-ovw){:target="\_blank"}
- [Android Toasts](https://developer.android.com/guide/topics/ui/notifiers/toasts){:target="\_blank"}
- [shadcn Sonner (Toast)](https://ui.shadcn.com/docs/components/sonner){:target="\_blank"}
- [Vapor UI Toast](https://vapor-ui.goorm.io/docs/components){:target="\_blank"}

<br />

### Chip

포커에서 칩 하나는 판돈의 단위다. 플레이어의 선택에 따라 베팅이 이루어진다. 칩 하나하나가 곧 게임의 상태를 나타낸다.

![poker_chips](img/poker_chips.jpg){: width="100%" .crop-h400}

<figcaption>
  <a href="https://commons.wikimedia.org/wiki/File:Poker_chips.jpg" target="_blank">Qz10, <i>Poker chips</i>, 2006. Public domain</a>
</figcaption>

화면에서도 사용자에게 새로운 선택 방식을 제공하기 시작했다. 데이터 조회 시 필터의 상태를 알려주고, 메일의 수신자를 표시하는 등 사용자의 선택이 칩과 같이 둥근 알약 모양으로 표현되고 있다.

Badge 컴포넌트는 정보 표시 목적이 크고, Chip 컴포넌트는 선택 및 제거 등의 사용자와의 상호작용이 주 관심사이다.

<div class="ui-demo">
  <div class="ui-demo-chip-stage">
    <div class="ui-demo-chip-ex">
      <div class="ui-demo-chips">
        <button type="button" class="ui-demo-chip" data-chip-filter>무료배달</button>
        <button type="button" class="ui-demo-chip" data-chip-filter>할인중</button>
        <button type="button" class="ui-demo-chip" data-chip-filter>4.5점 이상</button>
        <button type="button" class="ui-demo-chip" data-chip-filter>포장가능</button>
      </div>
    </div>
    <div class="ui-demo-chip-ex">
      <div class="ui-demo-chip-field" data-chip-field>
        <span class="ui-demo-chip ui-demo-chip-token">jimin@acme.com<button type="button" data-chip-remove aria-label="삭제">×</button></span>
        <span class="ui-demo-chip ui-demo-chip-token">seojun@acme.com<button type="button" data-chip-remove aria-label="삭제">×</button></span>
        <input type="text" data-chip-enter placeholder="name@company.com" aria-label="받는 사람 추가" />
      </div>
    </div>
  </div>
</div>

- [Material Design 3 Chips](https://m3.material.io/components/chips/overview){:target="\_blank"}
- [MUI Chip](https://mui.com/material-ui/react-chip/){:target="\_blank"}

<br />

### Snackbar

화면 아래쪽에 잠시 머물며 방금 일어난 일을 전한다. 다만 토스트와 달리, 가끔은 취소할 버튼을 하나 남겨 둔다. 지운 글을 되돌리는 그 작은 `실행 취소`가 그렇다.

스낵바에서 간식을 먹으며, 사용자는 단순한 액션을 취할 수 있도록 설계됐다.

![snackbar](img/snackbar.jpg){: width="100%" .crop-h400}

<figcaption>
  <a href="https://commons.wikimedia.org/wiki/File:Refreshment_stand_in_New_York_City_where_pineapple_and_orange_nectar_drinks_are_sold_for_5_cents,_07-1932_-_NARA_-_541881.jpg" target="_blank">Unknown photographer, <i>Refreshment stand in New York City</i>, 1932. Public domain</a>
</figcaption>

<div class="ui-demo">
  <div class="ui-demo-actions">
    <button type="button" class="ui-demo-btn" data-snackbar-btn>삭제하기</button></div>
  <div class="ui-demo-snackbar-stage">
    <div class="ui-demo-snackbar" data-snackbar>
      <span>글이 삭제되었습니다</span>
      <button type="button" data-snackbar-undo>실행 취소</button>
    </div>
  </div>
</div>

- [Material Design 3 Snackbar](https://m3.material.io/components/snackbar/overview){:target="\_blank"}
- [MUI Snackbar](https://mui.com/material-ui/react-snackbar/){:target="\_blank"}

<br />

### Radio

오래된 자동차 라디오에는 방송국을 기억하는 물리 버튼이 여러 개 붙어 있었다. 하나를 누르면 들어가고, 들어가 있던 다른 버튼은 튀어나오던 배타적 방식이다. 동시에 청취할 수 없었다. 그 기계의 메커니즘이 그대로 화면으로 건너왔다.

<div class="ui-demo">
  <div class="ui-demo-car-radio" role="radiogroup" aria-label="자동차 라디오">
    <div class="ui-demo-car-radio-dial" aria-hidden="true">
      <div class="ui-demo-car-radio-track">
        <div class="ui-demo-car-radio-ticks">
          <span class="is-lg"></span><span></span><span class="is-lg"></span><span></span><span class="is-lg"></span><span></span><span class="is-lg"></span><span></span><span class="is-lg"></span><span></span><span class="is-lg"></span>
        </div>
        <div class="ui-demo-car-radio-scale">
          <span>88</span><span>92</span><span>96</span><span>100</span><span>104</span><span>108</span>
        </div>
        <span class="ui-demo-car-radio-needle"></span>
      </div>
      <span class="ui-demo-car-radio-unit">FM</span>
    </div>
    <div class="ui-demo-car-radio-presets">
      <label>
        <input type="radio" name="ui-demo-car-radio" value="89.9" aria-label="1번 89.9" />
        <span class="ui-demo-car-radio-key">1</span>
      </label>
      <label>
        <input type="radio" name="ui-demo-car-radio" value="93.1" aria-label="2번 93.1" />
        <span class="ui-demo-car-radio-key">2</span>
      </label>
      <label>
        <input type="radio" name="ui-demo-car-radio" value="97.3" aria-label="3번 97.3" />
        <span class="ui-demo-car-radio-key">3</span>
      </label>
      <label>
        <input type="radio" name="ui-demo-car-radio" value="101.9" aria-label="4번 101.9" checked />
        <span class="ui-demo-car-radio-key">4</span>
      </label>
      <label>
        <input type="radio" name="ui-demo-car-radio" value="107.7" aria-label="5번 107.7" />
        <span class="ui-demo-car-radio-key">5</span>
      </label>
    </div>
  </div>
</div>

<div class="ui-demo">
  <div class="ui-demo-radios">
    <label><input type="radio" name="ui-demo-radio" checked /> 문 앞</label>
    <label><input type="radio" name="ui-demo-radio" /> 경비실</label>
    <label><input type="radio" name="ui-demo-radio" /> 택배함</label>
  </div>
</div>

- [MDN Radio](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/radio){:target="\_blank"}
- [MUI Radio](https://mui.com/material-ui/react-radio-button/){:target="\_blank"}
- [shadcn Radio Group](https://ui.shadcn.com/docs/components/radio-group){:target="\_blank"}
- [Vapor UI Radio](https://vapor-ui.goorm.io/docs/components){:target="\_blank"}
- [Material Design 3 Radio buttons](https://m3.material.io/components/radio-button/overview){:target="\_blank"}

<br />

### Accordion

아코디언이라는 악기는 주름을 당기면 벌어지고 밀어 넣으면 접힌다. 공기가 드나드는 그 주름처럼, 화면에서도 제목만 남긴 채 내용을 숨겼다가 필요할 때만 펼친다.

`FAQ`, `설정`, `서비스 정책`처럼 한 번에 노출하면 숨이 차는 글들을 위해 이 주름이 쓰인다.

<div class="ui-demo">
  <input type="checkbox" id="ui-demo-bellows-toggle" class="ui-demo-bellows-toggle" />
  <div class="ui-demo-actions">
    <label for="ui-demo-bellows-toggle" class="ui-demo-btn">
      <span class="ui-demo-bellows-off">펼치기</span>
      <span class="ui-demo-bellows-on">접기</span>
    </label>
  </div>
  <div class="ui-demo-bellows-stage">
    <div class="ui-demo-bellows">
      <div class="ui-demo-bellows-end ui-demo-bellows-keys" aria-hidden="true">
        <div class="ui-demo-bellows-whites">
          <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
        <div class="ui-demo-bellows-blacks">
          <span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
      </div>
      <div class="ui-demo-bellows-folds" aria-hidden="true">
        <span></span><span></span><span></span><span></span><span></span>
        <span></span><span></span><span></span><span></span><span></span>
        <span></span><span></span><span></span><span></span><span></span>
      </div>
      <div class="ui-demo-bellows-end ui-demo-bellows-bass" aria-hidden="true">
        <span></span><span></span><span></span><span></span>
        <span></span><span></span><span></span><span></span>
        <span></span><span></span><span></span><span></span>
        <span></span><span></span><span></span><span></span>
        <span></span><span></span><span></span><span></span>
      </div>
    </div>
  </div>
</div>

<div class="ui-demo">
  <div class="ui-demo-accordion">
    <details class="ui-demo-acc-item" open>
      <summary>배송은 얼마나 걸리나요</summary>
      <div class="ui-demo-acc-inner">서울·경기는 다음날, 그 외 지역은 2–3일 걸려요.</div>
    </details>
    <details class="ui-demo-acc-item">
      <summary>교환·반품은 어떻게 하나요</summary>
      <div class="ui-demo-acc-inner">수령일로부터 7일 이내, 마이페이지에서 신청할 수 있어요.</div>
    </details>
    <details class="ui-demo-acc-item">
      <summary>비회원도 주문할 수 있나요</summary>
      <div class="ui-demo-acc-inner">가능해요. 주문 조회에는 주문번호와 연락처가 필요해요.</div>
    </details>
  </div>
</div>

<figcaption>비배타적 아코디언 방식</figcaption>

- [MUI Accordion](https://mui.com/material-ui/react-accordion/){:target="\_blank"}
- [shadcn Accordion](https://ui.shadcn.com/docs/components/accordion){:target="\_blank"}
- [Bootstrap Accordion](https://getbootstrap.com/docs/5.3/components/accordion/){:target="\_blank"}

<br />

### Carousel

회전목마는 말이 회전하며 돌아간다. 배너, 후기, 상품 사진 등 화면에서 여러 장면이 차례로 노출된다.

![carousel](img/carousel.jpg){: width="100%" .crop-h400}

<figcaption>
  <a href="https://pin.it/5UViSXCtl" target="_blank">Carousel at night</a>
</figcaption>

<div class="ui-demo">
  <div class="ui-demo-carousel">
    <div class="ui-demo-carousel-frame" data-carousel-frame>
      <div class="ui-demo-track" data-carousel-track>
        <div class="ui-demo-slide ui-demo-slide-a"></div>
        <div class="ui-demo-slide ui-demo-slide-b"></div>
        <div class="ui-demo-slide ui-demo-slide-c"></div>
      </div>
      <div class="ui-demo-carousel-dots" data-carousel-dots>
        <button type="button" class="ui-demo-carousel-dot is-on" aria-label="1번째 슬라이드"></button>
        <button type="button" class="ui-demo-carousel-dot" aria-label="2번째 슬라이드"></button>
        <button type="button" class="ui-demo-carousel-dot" aria-label="3번째 슬라이드"></button>
      </div>
    </div>
  </div>
</div>

- [shadcn Carousel](https://ui.shadcn.com/docs/components/carousel){:target="\_blank"}
- [Material Design 3 Carousel](https://m3.material.io/components/carousel/overview){:target="\_blank"}

<br />

### Skeleton

뼈와 같은 모습이다.

화면에 서버로부터 응답받은 데이터들을 보여주기 전까지의 지연 동안 앞으로 렌더링될 UI의 형태를 간접적으로 노출시킬 수 있다.

<div class="ui-demo-split">
<div class="ui-demo">
  <div class="ui-demo-actions" style="margin-bottom: 12px;">
    <button type="button" class="ui-demo-btn" data-lego-btn>불러오기</button>
  </div>
  <div class="ui-demo-lego-stage" data-lego>
    <div class="ui-demo-lego-figure">
      <img class="ui-demo-lego-img ui-demo-lego-img-sk" src="img/classic_lego_skeleton.png?v=3" alt="" width="120" height="180" aria-hidden="true">
      <img class="ui-demo-lego-img ui-demo-lego-img-real" src="img/classic_lego.png" alt="레고 미니피겨" width="120" height="180">
    </div>
  </div>
</div>
<div class="ui-demo">
  <div class="ui-demo-yt-sk" aria-hidden="true">
    <div class="ui-demo-yt-sk-thumb"></div>
    <div class="ui-demo-yt-sk-meta">
      <div class="ui-demo-yt-sk-avatar"></div>
      <div class="ui-demo-yt-sk-texts">
        <div class="ui-demo-yt-sk-title"></div>
        <div class="ui-demo-yt-sk-title is-short"></div>
      </div>
    </div>
  </div>
</div>
</div>

- [MUI Skeleton](https://mui.com/material-ui/react-skeleton/){:target="\_blank"}
- [shadcn Skeleton](https://ui.shadcn.com/docs/components/skeleton){:target="\_blank"}
- [Vapor UI Skeleton](https://vapor-ui.goorm.io/docs/components/skeleton){:target="\_blank"}

<br />

### Hamburger

아이콘의 형태가 마치 빵과 패티가 합쳐진 햄버거와 유사해 붙여진 별칭이다. 공식 명칭은 아니므로, 조직 구성원들의 표현을 알아보고 사용해야 한다. Google Fonts와 Material Icons는 해당 아이콘을 `menu`라고 부른다.

<div class="ui-demo-split">
<div class="ui-demo ui-demo-burger-morph-wrap">
  <div class="ui-demo-actions" style="margin-bottom: 12px;">
    <button type="button" class="ui-demo-btn" data-burger-morph-btn>비교하기</button>
  </div>
  <div class="ui-demo-burger-morph" data-burger-morph>
    <div class="ui-demo-burger-morph-icon" aria-hidden="true">
      <span></span><span></span><span></span>
    </div>
    <img class="ui-demo-burger-morph-img" src="img/classic_cheeseburger.png" alt="" width="160" height="155" aria-hidden="true">
  </div>
</div>
<div class="ui-demo">
  <div class="ui-demo-burger">
    <div class="ui-demo-burger-bar">
      <button type="button" class="ui-demo-burger-btn" data-burger-btn aria-expanded="false" aria-label="메뉴">
        <span></span><span></span><span></span>
      </button>
    </div>
    <div class="ui-demo-burger-menu">
      <a href="/">홈</a>
      <a href="/project">프로젝트</a>
      <a href="/blog">블로그</a>
    </div>
  </div>
</div>
</div>

- [Google Fonts menu](https://fonts.google.com/icons?icon.query=menu){:target="\_blank"}
- [MUI Menu](https://mui.com/material-ui/react-menu/){:target="\_blank"}

<br />

## 마무리

본 글을 읽은 모든 이들이 내용에 대해서 평생 잊어버릴 것 같지 않다. 차주 팀원들과 식사할 때 안주거리로 사용해 봐야지 :3

<br />

## 참고

- [사내 디자인 시스템 (Vapor UI)](https://vapor-ui.goorm.io/){:target="\_blank"}
- [MUI Components](https://mui.com/material-ui/all-components/){:target="\_blank"}
- [Material Design 3](https://m3.material.io/components){:target="\_blank"}
- [shadcn](https://ui.shadcn.com/docs/components){:target="\_blank"}
- [Google Fonts](https://fonts.google.com/icons){:target="\_blank"}
- [Heinrich Merté, <i>The Fairy Tales of the Brothers Grimm</i>, 1881](https://wheatonwood.com/wp-content/uploads/2024/02/1881-breadcrumbs-of-hansel-gretel-from-the-fairy-tales-of-the-brothers-grim-1881-heirich-merte.jpeg){:target="\_blank"}
- [MUI Breadcrumbs](https://mui.com/material-ui/react-breadcrumbs/){:target="\_blank"}
- [shadcn Breadcrumb](https://ui.shadcn.com/docs/components/breadcrumb){:target="\_blank"}
- [Vapor UI Breadcrumb](https://vapor-ui.goorm.io/docs/components/breadcrumb){:target="\_blank"}
- [Windows Messenger, Coordinating Toast Pop-ups](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/winmessenger/im-toast-ovw){:target="\_blank"}
- [Android Toasts](https://developer.android.com/guide/topics/ui/notifiers/toasts){:target="\_blank"}
- [shadcn Sonner (Toast)](https://ui.shadcn.com/docs/components/sonner){:target="\_blank"}
- [Vapor UI Toast](https://vapor-ui.goorm.io/docs/components){:target="\_blank"}
- [Qz10, <i>Poker chips</i>, 2006. Public domain](https://commons.wikimedia.org/wiki/File:Poker_chips.jpg){:target="\_blank"}
- [Material Design 3 Chips](https://m3.material.io/components/chips/overview){:target="\_blank"}
- [MUI Chip](https://mui.com/material-ui/react-chip/){:target="\_blank"}
- [Unknown photographer, <i>Refreshment stand in New York City</i>, 1932. Public domain](https://commons.wikimedia.org/wiki/File:Refreshment_stand_in_New_York_City_where_pineapple_and_orange_nectar_drinks_are_sold_for_5_cents,_07-1932_-_NARA_-_541881.jpg){:target="\_blank"}
- [Material Design 3 Snackbar](https://m3.material.io/components/snackbar/overview){:target="\_blank"}
- [MUI Snackbar](https://mui.com/material-ui/react-snackbar/){:target="\_blank"}
- [MDN Radio](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/radio){:target="\_blank"}
- [MUI Radio](https://mui.com/material-ui/react-radio-button/){:target="\_blank"}
- [shadcn Radio Group](https://ui.shadcn.com/docs/components/radio-group){:target="\_blank"}
- [Vapor UI Radio](https://vapor-ui.goorm.io/docs/components){:target="\_blank"}
- [Material Design 3 Radio buttons](https://m3.material.io/components/radio-button/overview){:target="\_blank"}
- [MUI Accordion](https://mui.com/material-ui/react-accordion/){:target="\_blank"}
- [shadcn Accordion](https://ui.shadcn.com/docs/components/accordion){:target="\_blank"}
- [Bootstrap Accordion](https://getbootstrap.com/docs/5.3/components/accordion/){:target="\_blank"}
- [Carousel at night](https://pin.it/5UViSXCtl){:target="\_blank"}
- [shadcn Carousel](https://ui.shadcn.com/docs/components/carousel){:target="\_blank"}
- [Material Design 3 Carousel](https://m3.material.io/components/carousel/overview){:target="\_blank"}
- [MUI Skeleton](https://mui.com/material-ui/react-skeleton/){:target="\_blank"}
- [shadcn Skeleton](https://ui.shadcn.com/docs/components/skeleton){:target="\_blank"}
- [Vapor UI Skeleton](https://vapor-ui.goorm.io/docs/components/skeleton){:target="\_blank"}
- [Google Fonts menu](https://fonts.google.com/icons?icon.query=menu){:target="\_blank"}
- [MUI Menu](https://mui.com/material-ui/react-menu/){:target="\_blank"}

<script src="{{ '/assets/js/ui-naming-demo.js' | relative_url }}?v=18"></script>
