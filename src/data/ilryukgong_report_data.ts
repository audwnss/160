// 일육공 분석 보고서 프론트엔드용 정적 데이터
// Generated from product research summary and Google Play review raw data.

export const ilryukgongReportData = {
  "metadata": {
    "title": "일육공 160 프로덕트 및 VOC 분석 보고서 데이터",
    "product_name": "일육공 160",
    "company": "메타로고스",
    "app_provider": "엠엘투자자문",
    "source_review_file": "metalogos_googleplay.csv",
    "review_total_count": 136,
    "analysis_language": "ko-KR",
    "recommended_frontend_use": "정적 JSON 백엔드 데이터로 import하여 React 기반 분석 보고서 웹 프로토타입에 사용"
  },
  "product_info": {
    "product_overview": "일육공은 공모주 투자자를 위한 정보 탐색, 매력지수 기반 판단, 일정 관리, 실시간 경쟁률, 투자노트, 공모주 간편투자 및 투자일임 경험을 결합한 서비스다.",
    "launch_timeline": [
      {
        "date": "2022-12",
        "event": "일육공 정보서비스 론칭",
        "source_key": "metalogos_history"
      },
      {
        "date": "2024-05-31",
        "event": "공모주 자동투자 서비스 앱 출시 관련 기사 보도",
        "source_key": "businesspost_launch_article"
      },
      {
        "date": "2024-06",
        "event": "일육공 간편투자 서비스 론칭",
        "source_key": "metalogos_history"
      }
    ],
    "app_store_snapshot": {
      "name": "일육공 160 - 공모주 투자의 확률을 높이다",
      "provider": "엠엘투자자문",
      "downloads": "5만+",
      "last_updated_as_checked": "2026-07-08",
      "source_key": "google_play"
    },
    "service_features": [
      {
        "name": "공모주 매력지수",
        "description": "상장 예정 종목의 투자 매력도를 점수화하고 전문가 의견을 함께 제공한다."
      },
      {
        "name": "공모주 올인원 투자일임",
        "description": "우량 공모주 선별, 청약, 매도까지 자동화하는 투자일임 경험을 제공한다."
      },
      {
        "name": "실시간 청약 경쟁률",
        "description": "증권사별 균등배정 및 비례배정 경쟁률을 확인할 수 있도록 돕는다."
      },
      {
        "name": "나의 투자노트",
        "description": "청약 기록, 수익률, 월별·누적 수익을 관리하는 개인 투자 기록 기능이다."
      },
      {
        "name": "일정 관리 및 알림",
        "description": "공모주 청약, 환불, 상장 일정 등을 캘린더와 알림 중심으로 관리한다."
      },
      {
        "name": "증권사 제휴 기반 자동투자",
        "description": "제휴 증권사 계좌와 연결해 자동 청약 및 매도 플로우를 지원한다."
      }
    ],
    "main_targets": [
      {
        "segment": "공모주 초보 투자자",
        "needs": "복잡한 공모주 일정과 청약 판단을 쉽게 이해하고 싶어함"
      },
      {
        "segment": "시간 절약형 개인투자자",
        "needs": "청약 일정 확인, 증권사 선택, 매도 시점 관리를 자동화하고 싶어함"
      },
      {
        "segment": "공모주 경험 투자자",
        "needs": "매력지수, 경쟁률, 투자노트를 통해 더 효율적으로 판단하고 기록하고 싶어함"
      },
      {
        "segment": "30~50대 중심 투자자",
        "needs": "공모주 관심은 높지만 여러 증권사와 일정을 직접 관리하는 데 부담을 느낌"
      }
    ],
    "marketability": [
      "국내 IPO 시장의 일반투자자 청약 경쟁률과 청약증거금 규모가 높아 공모주 정보 탐색과 자동화 니즈가 존재한다.",
      "일육공은 단순 정보 앱보다 AI 기반 선별과 투자일임 자동화를 차별점으로 내세울 수 있다.",
      "성장 가능성은 크지만 금융 서비스 특성상 정보 정확성, 오류 없는 실행, 투자 기준 투명성이 핵심 리스크다."
    ],
    "related_products": [
      {
        "name": "공모러",
        "type": "공모주 정보·알림·매매일지 앱",
        "difference_from_160": "정보 탐색과 기록 중심. 일육공은 투자일임 자동화가 더 강한 차별점이다.",
        "source_key": "gongmorer_app_store"
      },
      {
        "name": "피너츠 공모주",
        "type": "공모주 캘린더·알림·계산기·매매일지 앱",
        "difference_from_160": "공모주 데이터 탐색과 계산 보조 중심. 일육공은 자동 청약·매도 경험을 더 전면에 둔다.",
        "source_key": "finuts_google_play"
      },
      {
        "name": "증권사 MTS",
        "type": "증권사별 청약 실행 앱",
        "difference_from_160": "개별 증권사 청약 실행에는 강하지만 여러 증권사와 종목을 통합 비교하는 경험은 제한적이다.",
        "source_key": "metalogos_160ipo"
      }
    ]
  },
  "design_system_for_report": {
    "note": "공식 디자인 시스템 문서는 확인되지 않았으므로, 아래는 일육공 분석 보고서 웹 프로토타입용 제안 디자인 시스템이다.",
    "design_keywords": [
      "신뢰감",
      "금융 리포트",
      "데이터 중심",
      "명확한 위계",
      "심플한 대시보드"
    ],
    "color_tokens": {
      "background": "#F6F8FB",
      "surface": "#FFFFFF",
      "surfaceMuted": "#EEF3F8",
      "ink": "#0B1220",
      "text": "#111827",
      "subText": "#4B5563",
      "primary": "#123C69",
      "primarySoft": "#DCEBFA",
      "accent": "#00A870",
      "accentSoft": "#DDF7EA",
      "positive": "#16A34A",
      "negative": "#DC2626",
      "mixed": "#F59E0B",
      "border": "#E5E7EB",
      "divider": "#D8DEE8"
    },
    "font_stack": "Pretendard, Noto Sans KR, Apple SD Gothic Neo, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
    "typography": {
      "display": {
        "size": "40px",
        "lineHeight": "52px",
        "weight": 800
      },
      "h1": {
        "size": "32px",
        "lineHeight": "42px",
        "weight": 800
      },
      "h2": {
        "size": "26px",
        "lineHeight": "36px",
        "weight": 700
      },
      "h3": {
        "size": "20px",
        "lineHeight": "30px",
        "weight": 700
      },
      "body": {
        "size": "15px",
        "lineHeight": "24px",
        "weight": 400
      },
      "caption": {
        "size": "12px",
        "lineHeight": "18px",
        "weight": 500
      }
    },
    "component_style": {
      "card": "흰색 배경, 16~20px radius, 1px border, 은은한 shadow, 데이터와 텍스트를 함께 보여주는 구조",
      "badge": "카테고리·감성·출처를 구분하는 작은 pill 형태",
      "chart": "막대 그래프 중심. positive는 green, negative는 red, mixed는 amber, primary data는 navy 계열 사용",
      "accordion": "VOC 원문을 카테고리별로 접고 펼칠 수 있게 구성",
      "table": "경쟁 프로덕트와 출처를 비교하는 2~4열 테이블 구조"
    }
  },
  "voc_analysis": {
    "review_summary": {
      "total_reviews": 136,
      "average_rating": 3.2,
      "median_rating": 3,
      "rating_distribution": [
        {
          "rating": 1,
          "count": 40
        },
        {
          "rating": 2,
          "count": 11
        },
        {
          "rating": 3,
          "count": 20
        },
        {
          "rating": 4,
          "count": 12
        },
        {
          "rating": 5,
          "count": 53
        }
      ]
    },
    "sentiment_rule": {
      "positive": "별점 4~5점",
      "negative": "별점 1~2점",
      "mixed_neutral": "별점 3점",
      "note": "카테고리 분석은 별점과 무관하게 오류, 불편, 개선 요청, 신뢰 저하 표현이 명시된 리뷰 중 대표 문제 1개를 기준으로 분류했다."
    },
    "sentiment_counts": [
      {
        "label": "긍정 VOC",
        "count": 65,
        "criteria": "4~5점",
        "percentage": 47.8
      },
      {
        "label": "부정 VOC",
        "count": 51,
        "criteria": "1~2점",
        "percentage": 37.5
      },
      {
        "label": "중립/혼합 VOC",
        "count": 20,
        "criteria": "3점",
        "percentage": 14.7
      }
    ],
    "problem_voc_rule": "문제성 VOC 1건당 대표 불편 1개만 대분류로 집계했다. 복수 문제를 포함한 리뷰도 가장 큰 사용자 손실을 유발하는 문제를 primary category로 지정했다.",
    "problem_voc_total": 89,
    "problem_categories": [
      {
        "name": "앱 안정성·성능·업데이트",
        "count": 27,
        "percentage_of_problem_voc": 30.3,
        "summary": "앱 실행 실패, 업데이트 후 오류, 튕김, 무한로딩, 느려짐, 서비스 이용 제한 버전 메시지가 반복적으로 발생한다.",
        "ux_implication": "금융 앱에서 안정성 문제는 단순 불편이 아니라 신뢰 하락과 즉시 이탈로 이어진다.",
        "recommended_direction": [
          "업데이트 전 회귀 테스트 강화",
          "무한로딩 타임아웃 및 재시도 제공",
          "오류 화면에서 해결 방법과 고객센터 연결 제공",
          "장애 발생 시 앱 내 공지와 푸시 안내"
        ],
        "representative_quotes": [
          {
            "review_id": 4,
            "rating": 2,
            "author": "도로히",
            "quote": "가끔가다 한번씩 로그인 버벅대면 이중로그인으로 다시 로그인 해야하는데 여간 귀찮은게 아니네요..휴대폰 인증에 뭐에... 이거 말고도 처음 시작시 증권개설 할때도 튕기면 처음부터 다시 시작해야 한다던지 앱 구동 안정성이 너무 떨어져요. 한 증권 계좌 개설로 10번이상 인증하고 튕기고를 반복했네요^^;; 인내심 개쩌는 나를 칭찬해"
          },
          {
            "review_id": 5,
            "rating": 3,
            "author": "김용권",
            "quote": "오늘 업데이트 했더니 실행하자마자 자꾸 팅기네요. 버그 있다고 팝업 뜨는데, 빨리 조치해주세요"
          },
          {
            "review_id": 6,
            "rating": 1,
            "author": "원주민 (싹쓸이)",
            "quote": "업데이트가 제대로 되지 않는 현상이 많습니다. 수익률이 제대로 반영되지 않아 신뢰가 가지 않네요"
          },
          {
            "review_id": 20,
            "rating": 3,
            "author": "기린식빵",
            "quote": "어플 자체는 도움이 많이 되는데, 너무 자주 팅기고 로그인도 맨날 풀려서 들어갈 때마다 귀찮음"
          },
          {
            "review_id": 45,
            "rating": 4,
            "author": "허두원",
            "quote": "공모주 투자 어플로 잘쓰고 있는데 어플안에 마이 메뉴가 로딩이 너무 오래걸립니다 화면이 떠도 누락된 정보가 많아요..개선 부탁드립니다"
          },
          {
            "review_id": 47,
            "rating": 1,
            "author": "이혜영",
            "quote": "계속오류나네요"
          }
        ]
      },
      {
        "name": "온보딩·인증·계좌연동",
        "count": 22,
        "percentage_of_problem_voc": 24.7,
        "summary": "회원가입, PASS 인증, 비밀번호 재설정, 신분증 OCR, 증권사 계좌 개설, 기존계좌 연결, 투자일임 신청 과정에서 실패 경험이 많다.",
        "ux_implication": "핵심 가치인 간편투자를 경험하기 전 단계에서 이탈이 발생한다.",
        "recommended_direction": [
          "전체 가입 단계 진행률 표시",
          "신분증 OCR 실패 원인과 재촬영 가이드 제공",
          "기존계좌 연결과 신규계좌 개설 차이 명확화",
          "실패 시 이어서 진행 가능한 복구 플로우 제공"
        ],
        "representative_quotes": [
          {
            "review_id": 10,
            "rating": 3,
            "author": "황진우 (Cloudgenie)",
            "quote": "회원가입 및 로그인이 안되요.."
          },
          {
            "review_id": 14,
            "rating": 1,
            "author": "김지영",
            "quote": "어플설치 및 가입하고 증권사를 등록하려고 하니 4개사만 가능하고 이마저도 nh증권은 신규계좌만 가능해서 앱을 삭제하고 싶습니다. 앱 삭제시 저의 정보도 함께 삭제되는건가요?"
          },
          {
            "review_id": 16,
            "rating": 3,
            "author": "최은지",
            "quote": "비번 까먹어서 재설정을 하려고 버튼을 누르면 흰 화면이 나와서 아무것도 하지 못하고 있어요...ㅠㅠ 이 부분 빠르게 개선 가능할까요? 앱 자체에 못 들어가니까 고객 센터 연락도 못합니다..ㅠㅠㅠ"
          },
          {
            "review_id": 23,
            "rating": 1,
            "author": "JW Yoo",
            "quote": "비번 재설정하면 흰색 빈 화면 나와요 사용 할수가 없네요"
          },
          {
            "review_id": 24,
            "rating": 3,
            "author": "로코",
            "quote": "이앱 처음 사용할려고 신청했는데 무지 복잡하네요 그냥 앱을 연동해 쓰는줄알았는데 계좌도 새로 만들어야하고 신분증 인증에서 10번도 넘게 재인증했는데 잘 안되더라고요 마지막으로 실패하면 그만둘려했더니 인증이 됐네요"
          },
          {
            "review_id": 28,
            "rating": 1,
            "author": "Jy Park",
            "quote": "비밀번호 변경이 불가하여 접속을 못하고있는 상황"
          }
        ]
      },
      {
        "name": "투자노트·수익률·개인 데이터",
        "count": 13,
        "percentage_of_problem_voc": 14.6,
        "summary": "투자노트 초기화, 수익률 계산 오류, 청약수수료 미반영, 월별·연도별 정렬 문제, 과거 기록 손실이 나타난다.",
        "ux_implication": "개인 투자 기록은 서비스 신뢰와 직결되며, 데이터 손실은 치명적인 불안 요인이 된다.",
        "recommended_direction": [
          "투자노트 데이터 백업 및 복구 상태 표시",
          "수수료·세금·대출이자 입력 필드 추가",
          "실제 수익률과 예상 수익률 구분",
          "월별·연도별·전체 리포트 제공"
        ],
        "representative_quotes": [
          {
            "review_id": 1,
            "rating": 3,
            "author": "김승애",
            "quote": "내가 배정받은 공모주를 상장전 미리 저장해둘수있으면좋을텐대요 그러면 상장일정도 잊지않고 좋을텐대"
          },
          {
            "review_id": 21,
            "rating": 3,
            "author": "Daniel Ahn",
            "quote": "일반종목은 투자노트쓰기 버튼이 있던데 스팩종목은 투자노트쓰기 버튼이 없나요?"
          },
          {
            "review_id": 36,
            "rating": 2,
            "author": "김주희",
            "quote": "예전에 쓰던 수익 노트는 작성하면 월별로 정리 됐었는데 지금은 그냥 리스트형이라 보기가 불편합니다. 그리고 이건 저만 그런지 모르겠는데 연도별 내용이 순차적으로 등록 된것도 아니고 뒤죽박죽 섞여있어요. 투자노트는 예전처럼 개선해주셨으면 좋겠습니다."
          },
          {
            "review_id": 53,
            "rating": 5,
            "author": "김찬혁",
            "quote": "개편후에 더 깔끔해지고 더 좋아졌는데 거의 대부분의 상황에서 공모주 정보를 확인 후 뒤로가기를 하면 무한로딩이 되어서 다시 로그인을 해야합니다 이거는 빠르게 고쳐주시면 감사하겠습니다 그리고 공모주 투자기록에 수수료 여부를 온/오프 방식으로 간단하게 추가하면 더 좋을것 같습니다 마지막으로 투자기록을 연간으로도 보게 해주세요 정말 유용하게 잘 쓰고 있습니다!"
          },
          {
            "review_id": 60,
            "rating": 1,
            "author": "gh min",
            "quote": "마이너스 수익률인데 청약수수료를 비용에 포함시키지 않는 방식으로 플러스 수익률으로 표시하네요. 편하게 공모주 투자 해보려는 것인데 실제 수익률을 알고자 하면 일일이 계산해야 되네요. 예전에 문의 했었는데 개선이 안되고 있네요. 전체수익률도 청약수수료 포함시 마이너스... 수익률 표시도 제대로 못하는 증권 관련 앱이라... 수익률부터 빨리 제대로 표시해 주시길 바랍니다."
          },
          {
            "review_id": 90,
            "rating": 1,
            "author": "아이스카페라떼",
            "quote": "어제까지만해도 잘됐는데 오늘 들어가니 로그인도 풀려있고 아무리 로그인시도해도 빙빙돌고 겨우 로그인했더니 투자노트 다 날라갔습니다. 거기다 월별 수익금도 엉망입니다. 11월께 12월에 들어가있고 다 뒤죽박죽이예요"
          }
        ]
      },
      {
        "name": "내비게이션·기본 사용성",
        "count": 11,
        "percentage_of_problem_voc": 12.4,
        "summary": "안드로이드 뒤로가기 버튼 동작, 비밀번호 입력 UX, 기능 구조 이해 부족, 안내 부족이 반복된다.",
        "ux_implication": "비주얼 디자인은 긍정적이나 실제 인터랙션과 플랫폼 규칙 대응이 부족하게 느껴진다.",
        "recommended_direction": [
          "시스템 뒤로가기와 앱 내 뒤로가기 동작 통일",
          "메인 화면 뒤로가기 2회 종료 패턴 적용",
          "비밀번호 입력 키패드와 삭제 버튼 개선",
          "처음 사용자용 가이드와 상태 안내 제공"
        ],
        "representative_quotes": [
          {
            "review_id": 3,
            "rating": 3,
            "author": "최인혁",
            "quote": "휴대폰 자체 뒤로가기 누르면 앱이 닫히는 것 좀 수정해주세요 왜 앱 내 뒤로가기 버튼만 눌러야하는지 이해가 안되고 넘 불편하네요 빠른 수정 부탁드립니다!"
          },
          {
            "review_id": 18,
            "rating": 2,
            "author": "JAY",
            "quote": "오류가 많고 ui ux도 별로임"
          },
          {
            "review_id": 22,
            "rating": 2,
            "author": "InFeCTioN",
            "quote": "앱 기능이나 인터페이스는 참 좋은데 안드로이드용 앱을 만들었으면 적어도 메인화면에서 뒤로가기 두번 하면 앱 종료되게끔 설계하는 건 필수입니다.. 아이폰 환경을 위주로 개발한 건지 뒤로가기 하면 앱 종료가 아닌 홈으로 나가지기만 하고 특정 메뉴 진입 상태에서 뒤로가기 누르면 이전 메뉴로 가는 게 아니라 홈으로 나가지네요. 매우 불편합니다."
          },
          {
            "review_id": 25,
            "rating": 3,
            "author": "mo mo",
            "quote": "뒤로가기를 누르면 이전화면으로 가지 않고 앱이 종료됩니다."
          },
          {
            "review_id": 26,
            "rating": 4,
            "author": "어쩌나",
            "quote": "뒤로가기 누르면 앱종료가 되어버림 ㄷㄷㄷ"
          },
          {
            "review_id": 43,
            "rating": 1,
            "author": "Hyun Sang Lee",
            "quote": "좀간소하게줄여라 이리저리그내용 산만하다"
          }
        ]
      },
      {
        "name": "서비스 정책·증권사 범위·고객지원/신뢰",
        "count": 9,
        "percentage_of_problem_voc": 10.1,
        "summary": "수수료 체감, 투자 기준 비공개, 제휴 증권사 제한, 문의 채널 부재, 자동 발송 이메일 문제가 나타난다.",
        "ux_implication": "투자일임 서비스에서는 알고리즘 세부 공식보다 최소한의 기준·상태·문의 경로의 투명성이 중요하다.",
        "recommended_direction": [
          "매력지수 산출 요소를 범주형으로 공개",
          "수수료 발생 조건과 예시 제공",
          "앱 내 고객센터 탭 고정",
          "문의 생성 시 오류코드 자동 첨부"
        ],
        "representative_quotes": [
          {
            "review_id": 13,
            "rating": 2,
            "author": "Hyeonseung Kim",
            "quote": "6000천원짜리 1주 배정받았는데 수수료 2000원 가져가면 너무한거 아닌가요?"
          },
          {
            "review_id": 30,
            "rating": 4,
            "author": "Thomas Kwon",
            "quote": "간편투자가 있고 공모주 정보라던지 매력지수라던지 참 좋은 앱 입니다. 간편투자도 해보려고 했는데 모든 증권사가 되는건 아니더군요. 이 증권사는 간편투자하고 이 증권사는 직접해야 하고 이러면 사용자 입장에서는 아 그냥 내가 다 직접하고 말지 뭘 귀찮게 라는 생각이 듭니다. 그리고 매번 로그인 요구와 일정 시간이 지나고 로그인하면 또 로그인 자체가 안되더군요. 이런저런 사용자 경험과 관련해 개선이 필요해보입니다."
          },
          {
            "review_id": 62,
            "rating": 1,
            "author": "mikky silver",
            "quote": "\"공모주 투자 일임 계약 서비스를 이용하면서 공모주 선정 기준을 묻자 내부 기준이라 공개할 수 없답니다. 내가 무슨 대단한 비밀을 요구한 것도 아닌데, 2~3회 테스트 투자 후에도 투자 경향성이 전혀 보이지 않길래 조심스럽게 물어봤더니, 매력지수 몇 점 이상이면 투자한다는 간단한 기준조차 안 알려주네요. 서비스에 100만 원 넘게 넣었는데, 공모주 선정 기준을 전혀 알려주지 않고, 내가 어디에 투자하는지도 선택할 수 없다니 어떻게 믿고 맡기라는 겁니까? 고객에게 최소한의 정보를 주지 않고 서비스만 강요하는 이런 방식은 납득할 수 없습니다. 상담자는 단답형 답변만 반복하고, 절이 싫으면 중이 나가야죠. 이만 탈퇴합니다. 정말 실망스럽네요.\""
          },
          {
            "review_id": 66,
            "rating": 1,
            "author": "이동진 (고도리)",
            "quote": "장난하시나.... 자동투자 가입할려니까 마지막에 관리자한테 문의해라고?.... 근데 문의하는 기능도 없네ㅇㅅ? 와 ㅋㅋㅋㅋㅋㅋㅋㅋㅋ"
          },
          {
            "review_id": 70,
            "rating": 3,
            "author": "yy y",
            "quote": "투자일임계약을 하고 직접투자하면 운용 중단될 수 있다는 안내를 받았는데 일육공은 언제 매수를 시작하는 건가요?? 오전 내내 기다려도 매수안내도 안 오고 일정이나 시스템을 모르겠어서 직접 한 건데 매수매도 공지를 따로 만들어주시거나 어플 내에 질문하는 공간 좀 만들어주세요."
          },
          {
            "review_id": 72,
            "rating": 1,
            "author": "Morris Kimrew",
            "quote": "사업 모델은 괜찮은거 같은데, 현재는 그 구현 상태가 너무 구림. 가입 진행 단계별 변수에 대한 고려가 충분히 안되어 있어서 중간에 뭔가 어그러지면(신규 계좌개설 불가 기간이라거나) 뭘 어디부터 이어서 해야되는지 답이 없음. 상담직원 둘 여력은 없을 수 있지, 근데 챗봇은 있으나 마나한 수준의 멍텅구리고, 이메일도 없고, 저기 구석에서 번호 찾아서 전화해야 됨. 빨리 개선해서 성장하길 기대함."
          }
        ]
      },
      {
        "name": "정보 정확성·알림·일정",
        "count": 7,
        "percentage_of_problem_voc": 7.9,
        "summary": "청약 일정 누락, 경쟁률 정보 오류, 알림 미작동, 주관사·환불일·추가 투자정보 요청이 나타난다.",
        "ux_implication": "일정과 경쟁률은 공모주 앱의 핵심 정보이므로 오류가 투자 기회 손실 불안으로 이어진다.",
        "recommended_direction": [
          "일정·경쟁률 데이터 검수 프로세스 강화",
          "알림 실패 감지 및 재발송 안내",
          "주관사·환불일·상장일 최고가 등 정보 확장",
          "변경 정보 히스토리 제공"
        ],
        "representative_quotes": [
          {
            "review_id": 11,
            "rating": 5,
            "author": "정원종",
            "quote": "공모주 투자매력도 상장후 금액등 여러가지 잘보고있습니다 스팩공모주도 업데이트되면 좋겠어요"
          },
          {
            "review_id": 35,
            "rating": 1,
            "author": "Good Day",
            "quote": "잘 사용하고 있었는데 업데이트 이후에 알림 이 오지 않습니다"
          },
          {
            "review_id": 38,
            "rating": 5,
            "author": "kim drift",
            "quote": "알림카톡에 공모주 점수도 표시해주세요."
          },
          {
            "review_id": 44,
            "rating": 5,
            "author": "hj kim",
            "quote": "매력지수 덕분에 잘쓰고 있습니다 매력지수 계산할때 구주매출비율도 고려해서 계산하나요? ㅠㅠ 구주매출비율 높은데 매력지수 높은 공모주 들어가면 가끔 손해가 날때가 있네요 ㅜ.ㅜ"
          },
          {
            "review_id": 46,
            "rating": 4,
            "author": "주유환",
            "quote": "덕분에 공모주 투자 잘하고 있습니다. 예전 버전에서는 공모주 투자점수나 공모주 청약일정시작일에 알람이 왔었는데 업데이트하고 나서는 알람이 오지 않네요. 설정에 알람도 켜놓고 알람권한도 허용했습니다. 지웠다 다시 설치해도 안오는데 공모주 청약시작 알람을 받을 수 있는 방법이 있을까요? 감사합니다."
          },
          {
            "review_id": 92,
            "rating": 2,
            "author": "최준환",
            "quote": "왜 업데이트 이후에 당일 공모일정은.안뜨나요? 1월29일 포스뱅크 상장일인데 ipo일정이 없다고 뜨네요 확인 요망입니다."
          }
        ]
      }
    ],
    "ux_opportunities": [
      {
        "title": "안정성 중심의 금융 앱 기본 신뢰 회복",
        "description": "앱 튕김, 무한로딩, 업데이트 실패, 접속 불가를 최우선으로 해결한다.",
        "priority": "P0"
      },
      {
        "title": "온보딩 단계별 가이드 개선",
        "description": "가입, 인증, 계좌연동, 투자일임 계약 단계의 진행률과 실패 복구 플로우를 제공한다.",
        "priority": "P0"
      },
      {
        "title": "투자 기준과 자동투자 프로세스 투명성 강화",
        "description": "매력지수 산출 요소, 청약·매도 상태, 미진행 사유, 수수료 조건을 사용자가 이해할 수 있게 공개한다.",
        "priority": "P1"
      },
      {
        "title": "투자노트 신뢰성과 리포트 기능 고도화",
        "description": "데이터 복구, 실제 수익률 계산, 월별·연도별 리포트를 제공한다.",
        "priority": "P1"
      },
      {
        "title": "안드로이드 내비게이션 UX 개선",
        "description": "뒤로가기, 앱 종료, 키패드, 화면 스택을 플랫폼 기본 기대에 맞춘다.",
        "priority": "P1"
      },
      {
        "title": "고객지원 접점 내재화",
        "description": "앱 내 고객센터, 오류코드 자동 첨부, 문의 상태 추적을 제공한다.",
        "priority": "P2"
      }
    ],
    "pain_points": [
      {
        "title": "간편투자 기대와 실제 온보딩 복잡도의 충돌",
        "description": "사용자는 쉽게 공모주 투자를 기대하지만 계좌개설, 신분증 인증, 투자일임계약에서 막힌다."
      },
      {
        "title": "업데이트 후 품질 저하 경험",
        "description": "업데이트 후 알림 미작동, 투자노트 초기화, 실행 실패가 반복된다."
      },
      {
        "title": "금융 데이터 오류에 따른 신뢰 저하",
        "description": "수익률 계산 오류, 경쟁률 정보 오류, 일정 누락은 투자 의사결정 불안을 만든다."
      },
      {
        "title": "반복 로그인과 비밀번호 입력 피로",
        "description": "로그인이 자주 풀리고 앱 실행마다 비밀번호를 요구해 사용 피로가 커진다."
      },
      {
        "title": "고객지원 부재로 인한 막막함",
        "description": "오류 발생 시 사용자가 어디에 문의하고 어떻게 해결해야 하는지 알기 어렵다."
      },
      {
        "title": "안드로이드 기본 UX 미준수",
        "description": "뒤로가기 동작이 앱 종료나 무한로딩으로 이어져 플랫폼 사용 기대와 어긋난다."
      }
    ],
    "reviews": [
      {
        "id": 1,
        "rating": 3,
        "author": "김승애",
        "review": "내가 배정받은 공모주를 상장전 미리 저장해둘수있으면좋을텐대요 그러면 상장일정도 잊지않고 좋을텐대",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "투자노트·수익률·개인 데이터"
      },
      {
        "id": 2,
        "rating": 5,
        "author": "김도엽",
        "review": "앱자체는 일육공 이용하는 고객 성향을 겨냥한듯 간단하고 심플합니다. 청약일정 살펴보고 청약하는 귀찮음이 싫거든요. 더 성장해서 더 많은 증권사들과 연계됐으면 좋겠습니다. 응원합니다.",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 3,
        "rating": 3,
        "author": "최인혁",
        "review": "휴대폰 자체 뒤로가기 누르면 앱이 닫히는 것 좀 수정해주세요 왜 앱 내 뒤로가기 버튼만 눌러야하는지 이해가 안되고 넘 불편하네요 빠른 수정 부탁드립니다!",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "내비게이션·기본 사용성"
      },
      {
        "id": 4,
        "rating": 2,
        "author": "도로히",
        "review": "가끔가다 한번씩 로그인 버벅대면 이중로그인으로 다시 로그인 해야하는데 여간 귀찮은게 아니네요..휴대폰 인증에 뭐에... 이거 말고도 처음 시작시 증권개설 할때도 튕기면 처음부터 다시 시작해야 한다던지 앱 구동 안정성이 너무 떨어져요. 한 증권 계좌 개설로 10번이상 인증하고 튕기고를 반복했네요^^;; 인내심 개쩌는 나를 칭찬해",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 5,
        "rating": 3,
        "author": "김용권",
        "review": "오늘 업데이트 했더니 실행하자마자 자꾸 팅기네요. 버그 있다고 팝업 뜨는데, 빨리 조치해주세요",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 6,
        "rating": 1,
        "author": "원주민 (싹쓸이)",
        "review": "업데이트가 제대로 되지 않는 현상이 많습니다. 수익률이 제대로 반영되지 않아 신뢰가 가지 않네요",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 7,
        "rating": 5,
        "author": "jh Lee",
        "review": "공모주 청약 매도일 전혀 신경쓰지 않고도 수익을 얻을 수 있어서 매우 좋습니다",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 8,
        "rating": 5,
        "author": "Kwanbae Park",
        "review": "앱 환경은 조금 부족할지 모르겠지만, 수익성은 좋습니다. 나만 알고 싶은 앱 이라고 하면 아시겠죠.",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 9,
        "rating": 5,
        "author": "박창용",
        "review": "별이 다섯개",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 10,
        "rating": 3,
        "author": "황진우 (Cloudgenie)",
        "review": "회원가입 및 로그인이 안되요..",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 11,
        "rating": 5,
        "author": "정원종",
        "review": "공모주 투자매력도 상장후 금액등 여러가지 잘보고있습니다 스팩공모주도 업데이트되면 좋겠어요",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "정보 정확성·알림·일정"
      },
      {
        "id": 12,
        "rating": 3,
        "author": "고창범",
        "review": "편해요.",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 13,
        "rating": 2,
        "author": "Hyeonseung Kim",
        "review": "6000천원짜리 1주 배정받았는데 수수료 2000원 가져가면 너무한거 아닌가요?",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "서비스 정책·증권사 범위·고객지원/신뢰"
      },
      {
        "id": 14,
        "rating": 1,
        "author": "김지영",
        "review": "어플설치 및 가입하고 증권사를 등록하려고 하니 4개사만 가능하고 이마저도 nh증권은 신규계좌만 가능해서 앱을 삭제하고 싶습니다. 앱 삭제시 저의 정보도 함께 삭제되는건가요?",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 15,
        "rating": 5,
        "author": "ᅳᅳ",
        "review": "편리하고좋습니다 ㅎㅎ... 문외한인 저한테는 소중한 어플이에요!! 감사합니다!",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 16,
        "rating": 3,
        "author": "최은지",
        "review": "비번 까먹어서 재설정을 하려고 버튼을 누르면 흰 화면이 나와서 아무것도 하지 못하고 있어요...ㅠㅠ 이 부분 빠르게 개선 가능할까요? 앱 자체에 못 들어가니까 고객 센터 연락도 못합니다..ㅠㅠㅠ",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 17,
        "rating": 4,
        "author": "watta118",
        "review": "좋아요 편해요",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 18,
        "rating": 2,
        "author": "JAY",
        "review": "오류가 많고 ui ux도 별로임",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "내비게이션·기본 사용성"
      },
      {
        "id": 19,
        "rating": 5,
        "author": "KO Haneol",
        "review": "좋아요!!!",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 20,
        "rating": 3,
        "author": "기린식빵",
        "review": "어플 자체는 도움이 많이 되는데, 너무 자주 팅기고 로그인도 맨날 풀려서 들어갈 때마다 귀찮음",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 21,
        "rating": 3,
        "author": "Daniel Ahn",
        "review": "일반종목은 투자노트쓰기 버튼이 있던데 스팩종목은 투자노트쓰기 버튼이 없나요?",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "투자노트·수익률·개인 데이터"
      },
      {
        "id": 22,
        "rating": 2,
        "author": "InFeCTioN",
        "review": "앱 기능이나 인터페이스는 참 좋은데 안드로이드용 앱을 만들었으면 적어도 메인화면에서 뒤로가기 두번 하면 앱 종료되게끔 설계하는 건 필수입니다.. 아이폰 환경을 위주로 개발한 건지 뒤로가기 하면 앱 종료가 아닌 홈으로 나가지기만 하고 특정 메뉴 진입 상태에서 뒤로가기 누르면 이전 메뉴로 가는 게 아니라 홈으로 나가지네요. 매우 불편합니다.",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "내비게이션·기본 사용성"
      },
      {
        "id": 23,
        "rating": 1,
        "author": "JW Yoo",
        "review": "비번 재설정하면 흰색 빈 화면 나와요 사용 할수가 없네요",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 24,
        "rating": 3,
        "author": "로코",
        "review": "이앱 처음 사용할려고 신청했는데 무지 복잡하네요 그냥 앱을 연동해 쓰는줄알았는데 계좌도 새로 만들어야하고 신분증 인증에서 10번도 넘게 재인증했는데 잘 안되더라고요 마지막으로 실패하면 그만둘려했더니 인증이 됐네요",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 25,
        "rating": 3,
        "author": "mo mo",
        "review": "뒤로가기를 누르면 이전화면으로 가지 않고 앱이 종료됩니다.",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "내비게이션·기본 사용성"
      },
      {
        "id": 26,
        "rating": 4,
        "author": "어쩌나",
        "review": "뒤로가기 누르면 앱종료가 되어버림 ㄷㄷㄷ",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "내비게이션·기본 사용성"
      },
      {
        "id": 27,
        "rating": 5,
        "author": "카사마리",
        "review": "청약이 너무너무 편해졌지 말입니다",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 28,
        "rating": 1,
        "author": "Jy Park",
        "review": "비밀번호 변경이 불가하여 접속을 못하고있는 상황",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 29,
        "rating": 5,
        "author": "성정우",
        "review": "160 일년동안 사용한 후기를 말씀드리면 아주 잘 사용하고 있습니다. 160 점수가 상당히 정확해서 60점 이상이면 거의 수익난다고 보시면 되고 스케줄관리도 잘 돼서 따로 관리하지 않아도 되니까 좋습니다 이젠 공모주가 거의 습관처럼 되버려서 수시로 들락날락하는데 공모주 플랫폼으로서 사업모델을 발전시켜나가시면 좋을 것 같습니다. 160의 무궁한 발전을 기원합니다 160 화이팅!!",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 30,
        "rating": 4,
        "author": "Thomas Kwon",
        "review": "간편투자가 있고 공모주 정보라던지 매력지수라던지 참 좋은 앱 입니다. 간편투자도 해보려고 했는데 모든 증권사가 되는건 아니더군요. 이 증권사는 간편투자하고 이 증권사는 직접해야 하고 이러면 사용자 입장에서는 아 그냥 내가 다 직접하고 말지 뭘 귀찮게 라는 생각이 듭니다. 그리고 매번 로그인 요구와 일정 시간이 지나고 로그인하면 또 로그인 자체가 안되더군요. 이런저런 사용자 경험과 관련해 개선이 필요해보입니다.",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "서비스 정책·증권사 범위·고객지원/신뢰"
      },
      {
        "id": 31,
        "rating": 5,
        "author": "흐그극",
        "review": "덕분에 공모주 청약에 발을 들여놓게 되었습니다. 더 많은 증권사들과 연결되면 좋겠어요",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 32,
        "rating": 4,
        "author": "TAEWOO S",
        "review": "공모주 일정과 투자노트 용도로만 쓰는중",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 33,
        "rating": 5,
        "author": "G L",
        "review": "삼성증권 계좌개설이 안되요 증권사연결하기에서 맨마지막단계에서 화면이 넘어가지질않아 개설이 안되고있어요 해결해주세요",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 34,
        "rating": 5,
        "author": "부지원",
        "review": "손경제",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 35,
        "rating": 1,
        "author": "Good Day",
        "review": "잘 사용하고 있었는데 업데이트 이후에 알림 이 오지 않습니다",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "정보 정확성·알림·일정"
      },
      {
        "id": 36,
        "rating": 2,
        "author": "김주희",
        "review": "예전에 쓰던 수익 노트는 작성하면 월별로 정리 됐었는데 지금은 그냥 리스트형이라 보기가 불편합니다. 그리고 이건 저만 그런지 모르겠는데 연도별 내용이 순차적으로 등록 된것도 아니고 뒤죽박죽 섞여있어요. 투자노트는 예전처럼 개선해주셨으면 좋겠습니다.",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "투자노트·수익률·개인 데이터"
      },
      {
        "id": 37,
        "rating": 1,
        "author": "김현수",
        "review": "설치 후 본인인증부터 되지않아 사용불가 쓸모없는 어플",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 38,
        "rating": 5,
        "author": "kim drift",
        "review": "알림카톡에 공모주 점수도 표시해주세요.",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "정보 정확성·알림·일정"
      },
      {
        "id": 39,
        "rating": 1,
        "author": "별자리",
        "review": "모바일 신분증으로도 계좌 개설 및 기본 계좌 연결이 가능하게 만들어 주세요",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 40,
        "rating": 1,
        "author": "KA071",
        "review": "증권사 연결과정에서 주소 입력이 안됨 엡의 완전성이 부족하다 생각되어 개설 포기",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 41,
        "rating": 1,
        "author": "이영선",
        "review": "본인 인증 절차가 안됩니다!!! 정확하게 입력했는데도 사용자 정보가 잘못 됐다고 나옵니다.",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 42,
        "rating": 3,
        "author": "XIANGYU JIN",
        "review": "외국인 등록증있어도 가입이 안되나봐요 ㅠㅠㅠ",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 43,
        "rating": 1,
        "author": "Hyun Sang Lee",
        "review": "좀간소하게줄여라 이리저리그내용 산만하다",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "내비게이션·기본 사용성"
      },
      {
        "id": 44,
        "rating": 5,
        "author": "hj kim",
        "review": "매력지수 덕분에 잘쓰고 있습니다 매력지수 계산할때 구주매출비율도 고려해서 계산하나요? ㅠㅠ 구주매출비율 높은데 매력지수 높은 공모주 들어가면 가끔 손해가 날때가 있네요 ㅜ.ㅜ",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "정보 정확성·알림·일정"
      },
      {
        "id": 45,
        "rating": 4,
        "author": "허두원",
        "review": "공모주 투자 어플로 잘쓰고 있는데 어플안에 마이 메뉴가 로딩이 너무 오래걸립니다 화면이 떠도 누락된 정보가 많아요..개선 부탁드립니다",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 46,
        "rating": 4,
        "author": "주유환",
        "review": "덕분에 공모주 투자 잘하고 있습니다. 예전 버전에서는 공모주 투자점수나 공모주 청약일정시작일에 알람이 왔었는데 업데이트하고 나서는 알람이 오지 않네요. 설정에 알람도 켜놓고 알람권한도 허용했습니다. 지웠다 다시 설치해도 안오는데 공모주 청약시작 알람을 받을 수 있는 방법이 있을까요? 감사합니다.",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "정보 정확성·알림·일정"
      },
      {
        "id": 47,
        "rating": 1,
        "author": "이혜영",
        "review": "계속오류나네요",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 48,
        "rating": 1,
        "author": "SH",
        "review": "너무 훌륭한 어플. 뒤로가기 무한로딩으로 조심조심 사용중인데 이젠 일정정보 누르면 자동으로 꺼버리는 기적까지 보여주심. 이래도 계속 써?? 라고 말하시는듯.",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 49,
        "rating": 4,
        "author": "장순영",
        "review": "잘 사용하고 있는 앱인데요. 몇달 전부터 뒤로 가기하면 무한로딩 걸려서 안되네요. 다시 나갔다가 열어야 하네요. 해결 바랍니다.",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 50,
        "rating": 5,
        "author": "정미래",
        "review": "너무 깔끔하고 좋은데 뒤로 가기하면 안돼요",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "내비게이션·기본 사용성"
      },
      {
        "id": 51,
        "rating": 1,
        "author": "이정혜",
        "review": "요새 무한로딩으로 자꾸 껐다 켜네요,,ㅠ",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 52,
        "rating": 2,
        "author": "dc shin",
        "review": "무한로딩 버그 좀 빨리 해결해주세요",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 53,
        "rating": 5,
        "author": "김찬혁",
        "review": "개편후에 더 깔끔해지고 더 좋아졌는데 거의 대부분의 상황에서 공모주 정보를 확인 후 뒤로가기를 하면 무한로딩이 되어서 다시 로그인을 해야합니다 이거는 빠르게 고쳐주시면 감사하겠습니다 그리고 공모주 투자기록에 수수료 여부를 온/오프 방식으로 간단하게 추가하면 더 좋을것 같습니다 마지막으로 투자기록을 연간으로도 보게 해주세요 정말 유용하게 잘 쓰고 있습니다!",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "투자노트·수익률·개인 데이터"
      },
      {
        "id": 54,
        "rating": 3,
        "author": "호랭이 (dkdjs)",
        "review": "뒤로 가기하면 무한로딩 걸로요",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "내비게이션·기본 사용성"
      },
      {
        "id": 55,
        "rating": 1,
        "author": "Kwangsik Son",
        "review": "뒤로 가기 하면 맨날 로딩중이고 로그인 할 때마다 비번 눌러야되서 번거롭고 불편함",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "내비게이션·기본 사용성"
      },
      {
        "id": 56,
        "rating": 2,
        "author": "Hong Hyuck Kim",
        "review": "업데이트도 제데로 안되고, 이벤트는 끝난지가 언제인데 아직도 D-3일이라합니까? 청약을 알아서 사고 팔고 해주니까 좋은앱인건 알겠는데, 자꾸 접속도 에러나고, 삼성증권은 아직도 승인대기중이라하고. 앱이 영 불안합니다. 손경제 듣고 가입했는데, 자꾸 실망감을 안겨주네요.",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 57,
        "rating": 1,
        "author": "와이제이",
        "review": "들어갈때마다 로그인 다시하라하네요 개선이 필요해보입니다.",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 58,
        "rating": 2,
        "author": "JaeKuk Jang",
        "review": "어플실행하면 접속이 되지 않고 어플 제거한 후 다시 설치하면 실행 됐다가 또 안되고 지금 몇 번째 삭제하고 설치하는지 모르겠네요",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 59,
        "rating": 2,
        "author": "브레드조",
        "review": "저도 손경제 듣고 가입했는데, 우선 앱이 너무 불친절하고 직관력이라고 해야하나? 너무 어려워요. 구성은 단순한데 뭘 하나하려면 뭐 부터해야할지 모르겠어요. 설명서도 없는거 같고, 뭘 찾아보려해도 볼만한게 없고, 내가 가입한 상태를 자세히 보려해도 보여지는것도 없고. 삼성증권 이벤트인가 응모하려해도 설명이 대충 되어있어요. 우선 어찌저찌해서 100만원은 넣어놨는데 그 다음을 어떻게 해야할지를 모르겠어요. 공모주 청약의 어려움과 번거로움을 덜어주고자 만든 어플이라면서, 통 모르겠어요. 그냥 증권사 어플로 하는게 더 나을꺼같아요.",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "내비게이션·기본 사용성"
      },
      {
        "id": 60,
        "rating": 1,
        "author": "gh min",
        "review": "마이너스 수익률인데 청약수수료를 비용에 포함시키지 않는 방식으로 플러스 수익률으로 표시하네요. 편하게 공모주 투자 해보려는 것인데 실제 수익률을 알고자 하면 일일이 계산해야 되네요. 예전에 문의 했었는데 개선이 안되고 있네요. 전체수익률도 청약수수료 포함시 마이너스... 수익률 표시도 제대로 못하는 증권 관련 앱이라... 수익률부터 빨리 제대로 표시해 주시길 바랍니다.",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "투자노트·수익률·개인 데이터"
      },
      {
        "id": 61,
        "rating": 1,
        "author": "brich tree wants to fly",
        "review": "상담이 되긴하나요? 설치해도 증권사 개설 에러뜨는데 기다리라고만 하네요",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 62,
        "rating": 1,
        "author": "mikky silver",
        "review": "\"공모주 투자 일임 계약 서비스를 이용하면서 공모주 선정 기준을 묻자 내부 기준이라 공개할 수 없답니다. 내가 무슨 대단한 비밀을 요구한 것도 아닌데, 2~3회 테스트 투자 후에도 투자 경향성이 전혀 보이지 않길래 조심스럽게 물어봤더니, 매력지수 몇 점 이상이면 투자한다는 간단한 기준조차 안 알려주네요. 서비스에 100만 원 넘게 넣었는데, 공모주 선정 기준을 전혀 알려주지 않고, 내가 어디에 투자하는지도 선택할 수 없다니 어떻게 믿고 맡기라는 겁니까? 고객에게 최소한의 정보를 주지 않고 서비스만 강요하는 이런 방식은 납득할 수 없습니다. 상담자는 단답형 답변만 반복하고, 절이 싫으면 중이 나가야죠. 이만 탈퇴합니다. 정말 실망스럽네요.\"",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "서비스 정책·증권사 범위·고객지원/신뢰"
      },
      {
        "id": 63,
        "rating": 5,
        "author": "박창주",
        "review": "필요한 정보가 많이 있어서 사용하기 편리합니다.",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 64,
        "rating": 1,
        "author": "mos A",
        "review": "공모주관련 최고앱인줄 알았는데 문제점은 두달이 넘어가도록 고치지도 않고 뭐하시는걸까요? (금일 상장인데 완료탭 넘어가버림, 입장시 비번, 투자노트 날짜선택 안되서 사용불가 등등)",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 65,
        "rating": 5,
        "author": "류동춘",
        "review": "손경제 듣고 가입해서 처음으로 공모주 청약해봅니다. 아직은 순조로운데 좋은 결과가 있으면 좋겠네요.",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 66,
        "rating": 1,
        "author": "이동진 (고도리)",
        "review": "장난하시나.... 자동투자 가입할려니까 마지막에 관리자한테 문의해라고?.... 근데 문의하는 기능도 없네ㅇㅅ? 와 ㅋㅋㅋㅋㅋㅋㅋㅋㅋ",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "서비스 정책·증권사 범위·고객지원/신뢰"
      },
      {
        "id": 67,
        "rating": 5,
        "author": "잔디머리",
        "review": "공모주 투자하기에 정말 유용합니다 !!",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 68,
        "rating": 5,
        "author": "아까초",
        "review": "증권계좌개설할때 신분증스캔만 포기안하고 넘어가면 상당히 편리한 앱",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 69,
        "rating": 5,
        "author": "Hyojoo Park",
        "review": "다른증권사도 빨리 오픈해주세요~ 너무 편하고 좋아요!",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 70,
        "rating": 3,
        "author": "yy y",
        "review": "투자일임계약을 하고 직접투자하면 운용 중단될 수 있다는 안내를 받았는데 일육공은 언제 매수를 시작하는 건가요?? 오전 내내 기다려도 매수안내도 안 오고 일정이나 시스템을 모르겠어서 직접 한 건데 매수매도 공지를 따로 만들어주시거나 어플 내에 질문하는 공간 좀 만들어주세요.",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "서비스 정책·증권사 범위·고객지원/신뢰"
      },
      {
        "id": 71,
        "rating": 4,
        "author": "강영지",
        "review": "잘 사용했었는데 이번주부터 내용이 안떠요ㅜㅜ 혹시나싶어 앱 삭제했다가 다시 깔았는데도 앱에 들어가면 내용이 하나도 안뜨네요ㅜㅜ 왜 그런걸까요?",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 72,
        "rating": 1,
        "author": "Morris Kimrew",
        "review": "사업 모델은 괜찮은거 같은데, 현재는 그 구현 상태가 너무 구림. 가입 진행 단계별 변수에 대한 고려가 충분히 안되어 있어서 중간에 뭔가 어그러지면(신규 계좌개설 불가 기간이라거나) 뭘 어디부터 이어서 해야되는지 답이 없음. 상담직원 둘 여력은 없을 수 있지, 근데 챗봇은 있으나 마나한 수준의 멍텅구리고, 이메일도 없고, 저기 구석에서 번호 찾아서 전화해야 됨. 빨리 개선해서 성장하길 기대함.",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "서비스 정책·증권사 범위·고객지원/신뢰"
      },
      {
        "id": 73,
        "rating": 1,
        "author": "임해성",
        "review": "기존계좌 연결부터 화면 먹통..무한반복",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 74,
        "rating": 1,
        "author": "Jiin Stella Kim",
        "review": "자동청약으로 투자일임신청을 하려고 할때 신청단계 중 증권사연결을 누르면 신규계좌만들기이든 기존계좌연결이든 다음 화면에 에러코드가 뜨고 진행이 되지 않습니다. error loading page Domain: undifineded Error code: 2 Description: SSL error: Host name mismatch 이렇게 메시지만 뜨고 더이상 진행되지 않습니다.",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 75,
        "rating": 5,
        "author": "지수",
        "review": "잘 사용하고 있습니다. 현재 자동투자 2곳만 되던디 향후 더 늘어 날까요?",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "서비스 정책·증권사 범위·고객지원/신뢰"
      },
      {
        "id": 76,
        "rating": 1,
        "author": "이동준",
        "review": "KB증권 투자일임하려눈데 신분증 2시간동안 찍어도 OCR 인식 안 됐다고 계약이 안 됩니다......... 전화도 안 받으시구 ㅎㅎ...",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 77,
        "rating": 5,
        "author": "JYong LEE",
        "review": "깔끔하고 다양한 정보가 있어서 좋네요 이런 어플과 업체가 왜 이제 나왔지",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 78,
        "rating": 1,
        "author": "이용호",
        "review": "약관동의는 왜 실행할때마다 해야되나요?ㅡㅡ",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 79,
        "rating": 5,
        "author": "승현이",
        "review": "너무 좋아요~~",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 80,
        "rating": 4,
        "author": "Seongbin Im",
        "review": "공모주 자동투자 가입하려는데, 기존 한투계좌 이용하려면 어떻게 해야되나요? 기존 한투계좌 선택하고 다음을 누르면 넘어가지를 않네요.",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 81,
        "rating": 5,
        "author": "아미타불나무",
        "review": "어플 디자인 사용방법이 직관적이다 이용하는데 어렵지않아 주변사람들에게 많이 추천함",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 82,
        "rating": 1,
        "author": "안성범",
        "review": "서비스 이용제한이있는 버전이라고 앱이 실행되지않습니다;;",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 83,
        "rating": 5,
        "author": "김상진",
        "review": "딱!! 공모주투자자분에게 필요앱으로 쵝오^^",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 84,
        "rating": 4,
        "author": "M F",
        "review": "S23 울트라 쓰는데 시스템 에러라고 뜹니다 서비스 이용제한이 있는 버전이라고 하네요",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 85,
        "rating": 5,
        "author": "김수진",
        "review": "관리자에게 문의하라고 서비스이용제한 됐다고 뜹니다ㅠㅠ",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 86,
        "rating": 1,
        "author": "이나라가 싫어진다",
        "review": "서비스이용 제한있는 버전이라고 삭제후 재설치하라는 메세지가 자꾸 뜨네요. 관리자에게 문의하라네요?",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 87,
        "rating": 1,
        "author": "강민",
        "review": "앱화면 스크롤시 화면이 덜컹거리며 버벅 거리는 느낌...",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 88,
        "rating": 1,
        "author": "김정식",
        "review": "왜 이리 어플이 느려진거야?",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 89,
        "rating": 1,
        "author": "오태식",
        "review": "비밀번호 대체 왜 만들었는지 이해불가. 업데이트 전이 100배 10000배 나았음. 매번 들어갈때마다 비번 치려니 개짜증남. 번호 자판도 직관적이지 않아서 내가 누르는건지 마는건지 ... ㄹㅇ 반성해라",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "내비게이션·기본 사용성"
      },
      {
        "id": 90,
        "rating": 1,
        "author": "아이스카페라떼",
        "review": "어제까지만해도 잘됐는데 오늘 들어가니 로그인도 풀려있고 아무리 로그인시도해도 빙빙돌고 겨우 로그인했더니 투자노트 다 날라갔습니다. 거기다 월별 수익금도 엉망입니다. 11월께 12월에 들어가있고 다 뒤죽박죽이예요",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "투자노트·수익률·개인 데이터"
      },
      {
        "id": 91,
        "rating": 5,
        "author": "뚜랑뚜랑",
        "review": "색감이나 아이콘 등 앱의 구성이 잘되있고 고급스러운 느낌입니다. 매력지수도 그 회사를 직관적으로 판단할 수 있게 해주어 많은 도움이 됩니다. 하지만, 투자노트 입력내용이 너무 간단합니다. 실 수익 계산을 할 수 없어요. 매도수량과 매도단가 만 입력하게끔 되어있어 수익이 과대계상되어보입니다. 항목에 대출이자, 공모 수수료 등 추가 비용이 반영될 것을 건의드립니다. 비례로 청약하는 경우는 대출이자 등의 사유로 수익률이 5만원, 10만원 이상도 차이가 나기에, 반영이 안되면 사용은 어려울 것 같아요.",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "투자노트·수익률·개인 데이터"
      },
      {
        "id": 92,
        "rating": 2,
        "author": "최준환",
        "review": "왜 업데이트 이후에 당일 공모일정은.안뜨나요? 1월29일 포스뱅크 상장일인데 ipo일정이 없다고 뜨네요 확인 요망입니다.",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "정보 정확성·알림·일정"
      },
      {
        "id": 93,
        "rating": 1,
        "author": "장성우",
        "review": "아니 왜 자꾸 패스 인증 후에 간편비밀번호 설정에서 입력해도 화면이 넘어가질않는거죠? 문제 해결 좀 부탁드립니다",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 94,
        "rating": 1,
        "author": "과민반응",
        "review": "가입이 안돼요",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 95,
        "rating": 1,
        "author": "최우석",
        "review": "패스로 가입 설치 하면 가입이 안되고 계속 모래시계만 돌아가요",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      },
      {
        "id": 96,
        "rating": 2,
        "author": "이약우",
        "review": "1. 업데이트 이후 투자노트 날라감. 2. 느려터짐. 3. 앱실행시 왜 비번을 입력해야하는지? 4. 숫자키패드에 잘못된 숫자 지우는 버튼이 없어서 매우 불편 5. 만들기만하고 지들은 사용안하나?",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "투자노트·수익률·개인 데이터"
      },
      {
        "id": 97,
        "rating": 1,
        "author": "개폭격",
        "review": "어플관리안하나요? 수익률 기록한거 복구됐으나 10월 이후 기록은 다 날라갔습니다. 수익률표시도 무슨 74.59999999999% 이렇게 나오고 또한 버벅거리는건 언제 고치나요? 이게 젤문제입니다 관리자없어요??",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "투자노트·수익률·개인 데이터"
      },
      {
        "id": 98,
        "rating": 3,
        "author": "Jay Andres",
        "review": "분석 내용부터 Ui까지 너무 좋은데, 개인 투자노트 입력에 문제가 있습니다. 이미 배정이 끝난 공모주인데도 '예상 배정 금액 입력' 이라고 나옵니다. 낼모레 상장인데 언제쯤 반영되련지...",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "투자노트·수익률·개인 데이터"
      },
      {
        "id": 99,
        "rating": 5,
        "author": "김다혜",
        "review": "지금까지 공모주하면서 기록했던 것들이 전부 없어졌어요 로그인도 풀려있었구요 원상복구안되나요????? 복구해주셔서 감사합니다",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "투자노트·수익률·개인 데이터"
      },
      {
        "id": 100,
        "rating": 1,
        "author": "JunS SPR (spr)",
        "review": "저번 업데이트 후 어플이 느려터져서 못쓰겠습니다 이번 업뎃후에도 딱히 상태가 개선이 안됐습니다 일주일만 더 기다려보고 삭제 할까 합니다",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 101,
        "rating": 3,
        "author": "박혜미",
        "review": "너무잘쓰고있었는데 업데이트이후로 여태껏 저장해뒀던 투자노트가 다초기화되어있네요 ? 그동안 저장해뒀던건 다시 볼수없나요 ?",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "투자노트·수익률·개인 데이터"
      },
      {
        "id": 102,
        "rating": 5,
        "author": "oo t",
        "review": "이번 업데이트하고 로그인을 다시 했는데 투자 기록이 날아가서 혹시 복구될까요?",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "투자노트·수익률·개인 데이터"
      },
      {
        "id": 103,
        "rating": 5,
        "author": "손정우",
        "review": "나의 투자노트 항목에서 전체 총합 누적 수익금은 볼수있는데 연도별 전체수익금도 볼수 있으면 좋겠습니다(예: 21년 1~12월, 22년 1~12월, 23년 1~12월 각각의 전체수익금). 현재 기준으로는 연도내 월별 수익금만 조회가능합니다(예: 23년 11월, 23년 12월..)",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 104,
        "rating": 5,
        "author": "윤지현",
        "review": "아주 잘 사용하고 있습니다.",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 105,
        "rating": 3,
        "author": "이윤정",
        "review": "아이폰에 설치해서 잘 사용했는데(너무 잘 사용했어요) 아이폰에 설치해서 너무잘 사용했는데 한 한달전부터인가 앱을 클릭하면 들어가지지를 않아요.다시 삭제했다가 설치해도 똑같은데 왜그럴까요? 정말 잘 사용하고 있었는데 너무 답답합니다. 왜그럴까요? 답변부탁드립니다.",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 106,
        "rating": 4,
        "author": "Teacher Yu",
        "review": "나의 투자노트에서 공모주 수익을 기록중입니다. 최근상장한 에코프로머티리얼즈는 배정주식 계산해보기 메뉴에서 청약후 수익을 기록하는 메뉴가 나오질 않습니다. 확인 부탁드립니다.",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 107,
        "rating": 3,
        "author": "Silvia",
        "review": "에코프로머티리얼즈 상장된지 며칠이 지나도록 배정주식 확인하기에서 투자기록하기로 넘어가지 않고 멈춰 있네요",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 108,
        "rating": 3,
        "author": "21 K",
        "review": "어플상에 고객지원센터 생겼으면 합니다. 1. 공모주 옆에 주관사도 표시 2. 환불일도 일정표에 포함 되었으면 합니다.",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "서비스 정책·증권사 범위·고객지원/신뢰"
      },
      {
        "id": 109,
        "rating": 5,
        "author": "안영이",
        "review": "검색해서 여러가지 받아봤는데 이거 빼고 다 지웠어요. 공모주 관련 앱들 중에서는 제일 좋은거 같아요. 한가지 건의? 부탁하자면 매매일지 쓸때 매도수수료, 제세금, 청약수수료 부분도 넣어서 손익금액에 반영되면 더 좋을거 같아요.",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 110,
        "rating": 3,
        "author": "optimus optimus",
        "review": "인스웨이브시스템즈 기관수요예측이 672대1인데 1872대1로 잘못 나오네요. 기존에도 계속 정보 오류가 있었습니다.",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "정보 정확성·알림·일정"
      },
      {
        "id": 111,
        "rating": 5,
        "author": "이병선",
        "review": "편리하고 정확한 증권소식",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 112,
        "rating": 5,
        "author": "김병기",
        "review": "핸드폰침입금지",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 113,
        "rating": 5,
        "author": "홀리몰리과카몰리",
        "review": "인터페이스가 눈에 편하고 다른 공모주 어플에비해 가독성이 좋습니다 추가로 상장일 최고가금액에 대한 정보도 넣어주시면 좋을거 같습니다 공모주청약은 종가보다는 시초가와 최고가가 제일 궁금하거든요ㅎ 그리고 유통가능금액도 중요한 정보인데 다른 어플에서도 제공하지 않네요 의무보유확약 경쟁률 보다는 의무보유확약 비율로 표기되는게 직관적으로 보입니다",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 114,
        "rating": 1,
        "author": "Young chul Jung (Jungy)",
        "review": "로그인이 계속 풀려서 사용이 어려울 지경",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 115,
        "rating": 5,
        "author": "L",
        "review": "정말 좋은 어플인데 업데이트 할 때마다 정상적인 루트로 업데이트가 안 되네요 어플 내에서 업데이트를 하라고 하는 버튼을 누르면 플레이 스토어로 연결이 안 되고 새로운 창이 뜨면서 업데이트를 하라고 하는데 여기서 업데이트를 눌러도 업데이트가 되지 않습니다 또한 이번 업데이트 같은 경우 플레이 스토어에서 업데이트를 누른 후 실행하니까 정상 작동이 하지 않아서 삭제 후 다시 다운로드를 하니 정상 작동하였습니다 이 부분만 해결된다면 정말 완벽한 어플이 될 것 같습니다",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 116,
        "rating": 1,
        "author": "SISUDA (시수다)",
        "review": "업데이트하고 나서 계속 오류...",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 117,
        "rating": 1,
        "author": "james wang",
        "review": "갑자기 업뎃하라며 이 폰에서 설치가 안됨. 갤s20",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "앱 안정성·성능·업데이트"
      },
      {
        "id": 118,
        "rating": 5,
        "author": "예문",
        "review": "좋은 어플 만들어 주셔서 너무 감사합니다 ^^",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 119,
        "rating": 5,
        "author": "NINE",
        "review": "주식공모주청약 최고어플 너무좋은어플이라 건의하자면, 증권투자기관이 많잖아용. 그래서 가끔 투자 못하는 공모주도 있는데 투자은행 선택해서 확인할수잇는 기능잇으면 좋겠어요. 그리고 캡쳐같은걸로 공모주 이득 실인증해서 공모주 이득 랭킹같은것도 잇으면 재밌고 좋을거같애요~ 다른 사용자들처럼 저도 매력지수 잇어서 너무 좋고 편합니다 개발자님 감사합니다.",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 120,
        "rating": 5,
        "author": "정상원",
        "review": "첨에 약간 정보가 틀린게 있어서 약간 아쉬웠는데 빠른 피드백과 수정 감사합니다. 메인으로 아주 잘 사용하고 있습니다. 어플에서 공모주 IR북만 다운 받을수 있음 더 좋을거 같습니다. 추천합니다",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 121,
        "rating": 4,
        "author": "jin q han",
        "review": "업데이트가 진행되지 않음.",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 122,
        "rating": 5,
        "author": "오득창",
        "review": "일육공덕분에 투자실적이 좋습니다. 덕분에 공모주 투자로 많은 수익을 올리고 있습니다. 다른 분 들도 저처럼 앱을 깔고 좋은 투자결과 얻으시길 바랍니다.",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 123,
        "rating": 5,
        "author": "U양",
        "review": "공모주 처음하는데 앱이 좋아서 그냥 봐도 재미있네요. 대만족 중이에요",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 124,
        "rating": 5,
        "author": "오현석",
        "review": "공모주라는 것을 알게되어 사용하게 되었습니다. 처음 투자함에도 매력지수라는 앱자체의 점수를 통해 그 공모주가 얼마나 좋은지 알 수 있어서 종목을 선택하는데 도움이 많이되고 매력지수가 높은 종목을 따라서 투자를 하면서 수익을 많이 보게 되었습니다. 또한 푸시를 통해 놓치고 있는 공모주 정보도 알 수 있어서 아주 좋은 공모주 앱입니다.",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 125,
        "rating": 5,
        "author": "이민선",
        "review": "공모주 알아보고 있었는데 써보니까 너무 좋아요 !~~~",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 126,
        "rating": 5,
        "author": "hs c",
        "review": "공모주 청약에 많은 도움이되네요",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 127,
        "rating": 1,
        "author": "Ryan",
        "review": "라이언 자산운용 일육공 서비스 변경안내 이메일이 1분에 몇개씩 개속 오네요 ㅡㅡ 자동 발송되게 한 것 같은데 스팸처럼 이게 뭔가요 불안해서 쓸 수 있을지 모르겠네요",
        "sentiment_by_rating": "부정",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "서비스 정책·증권사 범위·고객지원/신뢰"
      },
      {
        "id": 128,
        "rating": 5,
        "author": "JINWOO LEE",
        "review": "실시간 경쟁률도 확인할수 있어서 매우 편리합니다 전체 일정관리도 좋고 공모주 현안 체크에 매우 도움이 됩니다",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 129,
        "rating": 5,
        "author": "장준희 (운이좋다)",
        "review": "심플하고 편리한 기능으로 계속 사용하고 있습니다. 감사합니다.",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 130,
        "rating": 5,
        "author": "flyb",
        "review": "달력으로 표시도 되고 디자인도 깔끔해서 사용하기 좋으네요",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 131,
        "rating": 5,
        "author": "유현식",
        "review": "이번 기회에 공모주투자도 해봐야겠어요. 달력으로 일정확인이 잘되어있네요",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 132,
        "rating": 5,
        "author": "Jun P",
        "review": "심플이즈베스트!! 깔끔해서 가독성 좋고 편리해요~",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 133,
        "rating": 5,
        "author": "Bokgyun Jeon",
        "review": "IPO 관련 정보가 한 눈에 들어오도록 구성이 잘 되어 있네요. IPO 흥행 관련 추천도 해주어서 투자할 때 참고가 많이 되는 듯.",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 134,
        "rating": 5,
        "author": "Joey Lee",
        "review": "상장 일정을 모두 볼수 있어 편리합니다~ 점수로 종목판단을 할수 있는것도 좋습니다",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 135,
        "rating": 5,
        "author": "김강민",
        "review": "자문점수가 잘 나와서 점수만 보고 따라가면 되서 쉽습니다",
        "sentiment_by_rating": "긍정",
        "is_included_in_problem_voc_category_analysis": false,
        "primary_problem_category": null
      },
      {
        "id": 136,
        "rating": 3,
        "author": "바람의전사",
        "review": "공모주 관련 기능이 괜찮아 보여 설치하고 카카오톡 시작하기 누르고 동의하고 시작하기 눌렀는데 더이상 진행이 안되네여. ㅠ.ㅠ 확인해 보고 개선이 필요한 듯하네여. 앱 평가글을 몇 시간 전에도 올렸는데 지웠네여. 그럴거면 왜 평가글을 남기라고 하는건지...",
        "sentiment_by_rating": "중립/혼합",
        "is_included_in_problem_voc_category_analysis": true,
        "primary_problem_category": "온보딩·인증·계좌연동"
      }
    ]
  },
  "sources": {
    "metalogos_history": {
      "label": "메타로고스 공식 히스토리",
      "url": "https://metalogos.ai/metalogos"
    },
    "metalogos_160ipo": {
      "label": "일육공 공식 소개 페이지",
      "url": "https://metalogos.ai/160ipo"
    },
    "google_play": {
      "label": "Google Play 일육공 앱 페이지",
      "url": "https://play.google.com/store/apps/details?id=com.qniverse.ipo&hl=ko"
    },
    "businesspost_launch_article": {
      "label": "비즈니스포스트 출시 기사",
      "url": "https://www.businesspost.co.kr/BP?command=article_view&num=354101"
    },
    "dnews_article": {
      "label": "대한경제 스타트업스토리 기사",
      "url": "https://www.dnews.co.kr/uhtml/view.jsp?idxno=202412251136414560904"
    },
    "yna_nh_article": {
      "label": "연합뉴스 NH투자증권 제휴 기사",
      "url": "https://www.yna.co.kr/view/AKR20250623113600008"
    },
    "unicorn_factory_article": {
      "label": "유니콘팩토리 AI 투자기술 기사",
      "url": "https://www.unicornfactory.co.kr/article/2025122208160962256"
    },
    "gongmorer_app_store": {
      "label": "공모러 App Store",
      "url": "https://apps.apple.com/kr/app/%EA%B3%B5%EB%AA%A8%EB%9F%AC/id1598652932"
    },
    "finuts_google_play": {
      "label": "피너츠 공모주 Google Play",
      "url": "https://play.google.com/store/apps/details?id=com.daeduck.finuts&hl=ko"
    }
  }
} as const;

export type IlryukgongReportData = typeof ilryukgongReportData;
