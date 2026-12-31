const portfolioEntries = {
  "ko": {
    "amet": {
      "title": "AMET 자율주행 경진대회",
      "meta": "VEHICLE CONTROL",
      "body": "<article class=\"card\"><div class=\"kind\">VEHICLE CONTROL</div><h3>AMET 자율주행 경진대회</h3><p>신호 대기부터 출발, 콘 회피, 시작 지점 복귀까지 미션별로 실차 주행을 점검했습니다.</p><div aria-label=\"사용 기술\" class=\"tags\"><span>LiDAR</span><span>경로 추종</span><span>실차 제어</span></div><details open=\"\"><summary>프로젝트 상세 보기</summary><dl><dt>문제</dt><dd>직각 코너에서 경로를 따라가고 콘 배치에 맞게 좌우 회피 방향을 조정해야 했습니다.</dd><dt>접근 방법</dt><dd>실차로 신호 대기·출발, 경로 추종, LiDAR 기반 콘 회피, 시작 지점 복귀 미션을 다루며 제어 파라미터를 조정했습니다.</dd><dt>사용 기술</dt><dd>LiDAR · 경로 추종 · 실차 제어</dd><dt>결과</dt><dd>직각 코너 주행과 좌우 회피에서 개선할 문제를 확인했습니다. [대회 공식 명칭·날짜·최종 결과 확인]</dd><dt>내 역할</dt><dd class=\"check\">[본인 담당 역할 입력]</dd></dl></details></article>",
      "category": "projects"
    },
    "xray-dataset": {
      "title": "X-ray 검사 AI 데이터 검증",
      "meta": "DATA VALIDATION",
      "body": "<article class=\"card\"><div class=\"kind\">DATA VALIDATION</div><h3>X-ray 검사 AI 데이터 검증</h3><p>제조 검사 영상과 객체 라벨을 대조해 바운딩 박스가 올바르게 대응하는지 점검했습니다.</p><div aria-label=\"사용 기술\" class=\"tags\"><span>X-ray</span><span>XML</span><span>YOLO</span></div><details open=\"\"><summary>프로젝트 상세 보기</summary><dl><dt>문제</dt><dd>검사 영상에 맞는 라벨이 연결되고 객체 위치가 제대로 표시되는지 확인해야 했습니다.</dd><dt>접근 방법</dt><dd>이미지와 XML·YOLO 라벨을 매칭하고 바운딩 박스를 시각화해 대조했습니다.</dd><dt>사용 기술</dt><dd>X-ray · XML · YOLO</dd><dt>결과</dt><dd>기억에 따른 집계는 라벨 500개, 바운딩 박스 1,147개이며 해당 점검에서 발견한 오류는 0건입니다. [검증 범위 확인]</dd><dt>내 역할</dt><dd class=\"check\">[본인 담당 역할 입력]</dd></dl></details></article>",
      "category": "projects"
    },
    "carpick": {
      "title": "CarPick · 카픽",
      "meta": "2025.09–2026.09 · 고려대학교 필드로봇실험실",
      "body": "<article class=\"card\"><div class=\"kind\">DAMAGE ASSESSMENT</div><h3>CarPick · 카픽</h3><p class=\"meta\">2025.09–2026.09 · 고려대학교 필드로봇실험실</p><p>차량 손상 사진과 견적 데이터를 연결해 모바일 웹에서 수리비를 산출했습니다.</p><details open=\"\"><summary>프로젝트 상세 보기</summary><dl><dt>문제</dt><dd>손상 부위와 유형을 분할하고, 시각적 손상 정도를 수리비로 환산해야 했습니다.</dd><dt>접근 방법</dt><dd>AI Hub 사고 차량 이미지 약 63만 장과 견적 약 12만 건을 전처리했습니다. 손상 면적 비율, 박스 수와 부품 정보를 회귀 모델에 연결했습니다.</dd><dt>사용 기술</dt><dd>U-Net · U-Net++ · Detectron2 · Mask R-CNN · Random Forest · CatBoost · Gradio</dd><dt>결과</dt><dd>캡스톤 단계에서 Mask R-CNN mIoU 0.437, Random Forest RMSE 50,840원·R² 0.805를 기록했습니다. AIT 연구의 손상 부위 분할은 mIoU 0.5790·Mean Dice 0.6750, CatBoost 테스트셋은 MAE 18,439원·R² 0.7233이었습니다. Gradio 데모에서 20초 이내 견적 산출을 검증했습니다.</dd><dt>내 역할</dt><dd>팀장으로 연구 기획, 데이터 전처리, 파이프라인 설계, 모델링과 논문 집필을 총괄했습니다.</dd></dl></details></article>",
      "category": "projects"
    },
    "road-hazards": {
      "title": "모바일 로봇 노면 위험 요소 인식",
      "meta": "2025.03–2025.06 · 고려대학교 필드로봇실험실",
      "body": "<article class=\"card\"><div class=\"kind\">ROBOT PERCEPTION</div><h3>모바일 로봇 노면 위험 요소 인식</h3><p class=\"meta\">2025.03–2025.06 · 고려대학교 필드로봇실험실</p><p>보도블록 파손, 점자블록, 맨홀 등 실외 주행 환경의 노면 특징을 탐지했습니다.</p><details open=\"\"><summary>프로젝트 상세 보기</summary><dl><dt>문제</dt><dd>실외 로봇의 주행에 영향을 주는 노면 요소의 위치와 경계를 파악해야 했습니다.</dd><dt>접근 방법</dt><dd>AI Hub·Roboflow 영상으로 탐지 모델을 학습하고 SAM 마스크로 박스 경계를 보정했습니다.</dd><dt>사용 기술</dt><dd>YOLOv8n · SAM ViT-B · LabelImg · Docker · OpenCV</dd><dt>결과</dt><dd>맨홀 검출 Precision 0.913, mAP@0.5 0.870. 마스크 기반 보정 IoU 약 0.73. 웹캠 추론과 반자동 라벨링 환경을 구축했습니다.</dd><dt>내 역할</dt><dd>학부연구생으로 노면 데이터 전처리, 탐지 모델 학습 및 후처리 작업에 참여했습니다.</dd></dl></details></article>",
      "category": "projects"
    },
    "lh-testbed": {
      "title": "LH 무인이송체 테스트베드 구축",
      "meta": "2025.01–2025.09 · LH(한국토지주택공사)",
      "body": "<article class=\"card\"><div class=\"kind\">FIELD TEST</div><h3>LH 무인이송체 테스트베드 구축</h3><p class=\"meta\">2025.01–2025.09 · LH(한국토지주택공사)</p><p>주거단지에서 서비스 로봇을 운영할 때 적용되는 안전 기준을 검토했습니다.</p><details open=\"\"><summary>프로젝트 상세 보기</summary><dl><dt>문제</dt><dd>주거단지 내 로봇 실증에 적용되는 건축·도로교통 기준을 파악해야 했습니다.</dd><dt>접근 방법</dt><dd>주거단지에서 서비스 로봇을 운영할 때 적용되는 안전 기준을 검토했습니다.</dd><dt>사용 기술</dt><dd>국내 법·제도 조사 · 실증 안전 기준 분석</dd><dt>결과</dt><dd>건축 관련 규정과 도로교통 안전 기준의 법적·기술적 검토를 지원했습니다.</dd><dt>내 역할</dt><dd>고려대학교 세종캠퍼스 필드로봇실험실 학부 연구 보조.</dd></dl></details></article>",
      "category": "projects"
    },
    "street-sweeper": {
      "title": "국클 2.0 · 자율주행 전기청소차 실증",
      "meta": "2025.01–2025.11 · 스카이오토넷·리텍",
      "body": "<article class=\"card\"><div class=\"kind\">FIELD TEST</div><h3>국클 2.0 · 자율주행 전기청소차 실증</h3><p class=\"meta\">2025.01–2025.11 · 스카이오토넷·리텍</p><p>캠퍼스 내 전기노면청소차 주행 경로와 보행자 안전 위험을 조사했습니다.</p><details open=\"\"><summary>프로젝트 상세 보기</summary><dl><dt>문제</dt><dd>청소차 운행 경로에서 보행자와의 충돌 위험을 파악해야 했습니다.</dd><dt>접근 방법</dt><dd>캠퍼스 내 전기노면청소차 주행 경로와 보행자 안전 위험을 조사했습니다.</dd><dt>사용 기술</dt><dd>현장 주행 경로 설정 · 위험 요소 매핑</dd><dt>결과</dt><dd>주행 경로를 설계하고 안전 위험 요소를 지도에 표시한 보고서를 작성했습니다.</dd><dt>내 역할</dt><dd>고려대학교 세종캠퍼스 필드로봇실험실 학부 연구 보조.</dd></dl></details></article>",
      "category": "projects"
    },
    "ait-2026": {
      "title": "An AI-based Framework for Vehicle Damage Segmentation and Automated Repair Cost Estimation",
      "meta": "2026년 1월 12–15일 · 베트남 다낭 · 제1저자 구두 발표 · 발표 확인서 A26-063",
      "body": "<article class=\"row paper\">\n<div class=\"kind\">AIT2026 · Best Paper Award</div>\n<h3 lang=\"en\">An AI-based Framework for Vehicle Damage Segmentation and Automated Repair Cost Estimation</h3>\n<p class=\"paper-authors\" lang=\"en\"><strong>Junsu Ahn</strong>, Juhee Bok, Young-Eun Song, Jinwon Yoon</p>\n<div>International Conference on Advanced Innovation Technology 2026 (AIT2026)</div>\n<div>2026년 1월 12–15일 · 베트남 다낭 · 제1저자 구두 발표 · 발표 확인서 A26-063</div>\n</article>",
      "category": "research"
    },
    "apte-2026": {
      "title": "A Deep Learning-Driven Framework for Vehicle Damage Segmentation and Repair Cost Prediction",
      "meta": "2026년 7월 8–10일 · 대한민국 제주 · 제1저자",
      "body": "<article class=\"row paper\">\n<div class=\"kind\">APTE 2026 · 학술대회 논문</div>\n<h3 lang=\"en\">A Deep Learning-Driven Framework for Vehicle Damage Segmentation and Repair Cost Prediction</h3>\n<p class=\"paper-authors\" lang=\"en\"><strong>Junsu Ahn</strong>, Juhee Bok, Young-Eun Song, Jinwon Yoon</p>\n<div>The 15th Asia-Pacific Conference on Transportation and the Environment (APTE 2026)</div>\n<div>2026년 7월 8–10일 · 대한민국 제주 · 제1저자</div>\n<p class=\"paper-summary\">손상 부위 32개 클래스와 손상 종류 4개 클래스를 별도 모델로 분할했습니다. 초록의 Random Forest 성능은 RMSE 52,482원, MAE 11,607원, R² 0.75입니다.</p>\n<p><a href=\"https://sites.google.com/view/kus-mint/publications/conferences\">연구실 학술대회 실적 목록</a></p></article>",
      "category": "research"
    },
    "technical-journal": {
      "title": "AI-Based Vehicle Damage Assessment Using Instance Segmentation and Machine Learning for Repair Cost Estimation",
      "meta": "제1저자 · 교신저자 Jinwon Yoon · Minor Revision 완료(이력서 기준) · 최종 게재 여부 미확인",
      "body": "<article class=\"row paper\">\n<div class=\"kind\">저널 투고</div>\n<h3 lang=\"en\">AI-Based Vehicle Damage Assessment Using Instance Segmentation and Machine Learning for Repair Cost Estimation</h3>\n<p class=\"paper-authors\" lang=\"en\"><strong>Junsu Ahn</strong>, Juhee Bok, Young-Eun Song, Jinwon Yoon</p>\n<div>Technical Journal · Tehnički glasnik (<a href=\"https://hrcak.srce.hr/en/tehnickiglasnik\">Scopus 등재 저널</a>)</div>\n<div>제1저자 · 교신저자 Jinwon Yoon · Minor Revision 완료(이력서 기준) · 최종 게재 여부 미확인</div>\n<p class=\"paper-summary\">원고 초록의 손상 부위 분할 성능은 mIoU 0.5790, Dice 0.6750입니다. CatBoost의 수리비 예측 성능은 MAE 18,439원, R² 0.7233입니다.</p>\n</article>",
      "category": "research"
    },
    "ksae-2026": {
      "title": "차량 외관 손상 부위 및 손상 종류 정밀 분할을 위한 이중 인스턴스 세그멘테이션 프레임워크 설계 및 성능 분석",
      "meta": "2026년 5월 20–23일 · 제주국제컨벤션센터(ICC 제주) · 제1저자 · 학술대회 논문집 pp. 1970–1979",
      "body": "<article class=\"row paper\">\n<div class=\"kind\">KSAE 2026 · 춘계학술대회 논문</div>\n<h3 lang=\"ko\">차량 외관 손상 부위 및 손상 종류 정밀 분할을 위한 이중 인스턴스 세그멘테이션 프레임워크 설계 및 성능 분석</h3>\n<p class=\"paper-authors\" lang=\"ko\"><strong>안준수</strong>, 복주희</p>\n<div>2026 한국자동차공학회 춘계학술대회 · 융합S/W 및 AI 분야</div>\n<div>2026년 5월 20–23일 · 제주국제컨벤션센터(ICC 제주) · 제1저자 · 학술대회 논문집 pp. 1970–1979</div>\n<p class=\"paper-summary\">AI Hub 이미지 632,694장으로 손상 부위와 종류를 별도 학습했습니다. 30,000회 학습에서 ResNet-50 대비 ResNeXt-101의 마스크 AP는 손상 종류 3.63에서 4.20, 손상 부위 20.50에서 22.06으로 상승했습니다.</p>\n<p><a href=\"https://ksae.org/journal_list/search_index.php?keyfield=&amp;keyword=&amp;kwon_title=JUVDJUI2JTk4JUVBJUIzJTg0JUVEJTk1JTk5JUVDJTg4JUEwJUVCJThDJTgwJUVEJTlBJThD&amp;mode=view&amp;page=85&amp;page_mode=all&amp;sid=59228\">한국자동차공학회 논문집 수록 정보 · pp. 1970–1979</a></p></article>",
      "category": "research"
    },
    "kics-vision-lidar": {
      "title": "ROS 2 기반 Vision-LiDAR 융합 자율주행 시스템 구현 및 이벤트 기반 경로 분기 기법",
      "meta": "2026년 6월 18일 · 해비치 호텔&리조트 제주 · 제1저자 · 포스터 24F-P-16",
      "body": "<article class=\"row paper\">\n<div class=\"kind\">KICS 2026 · 하계학술대회 논문</div>\n<h3 lang=\"ko\">ROS 2 기반 Vision-LiDAR 융합 자율주행 시스템 구현 및 이벤트 기반 경로 분기 기법</h3>\n<p class=\"paper-authors\" lang=\"ko\"><strong>안준수</strong>, 복주희</p>\n<div>한국통신학회 2026년도 하계종합학술발표회</div>\n<div>2026년 6월 18일 · 해비치 호텔&amp;리조트 제주 · 제1저자 · 포스터 <strong>24F-P-16</strong></div>\n<p class=\"paper-summary\">WEGO LIMO에서 Cartographer SLAM·AMCL·Nav2와 OpenCV 신호·QR 인식을 연결해 신호 대기, 좌회전, QR 경로 분기, 최종 주차를 실차에서 검증했습니다.</p>\n<p><a href=\"https://conf.kics.or.kr/2026s/downloadProgram?type=program#page=134\">한국통신학회 공식 프로그램 · 포스터 24F-P-16</a></p></article>",
      "category": "research"
    },
    "kics-active-suspension": {
      "title": "지형 인지 기반 가변지상고 제어를 활용한 능동현가장치 AMR의 주행안정성 향상 연구",
      "meta": "2026년 6월 19일 · 해비치 호텔&리조트 제주 · 제1저자 · 포스터 36A-P-71",
      "body": "<article class=\"row paper\">\n<div class=\"kind\">KICS 2026 · 하계학술대회 논문</div>\n<h3 lang=\"ko\">지형 인지 기반 가변지상고 제어를 활용한 능동현가장치 AMR의 주행안정성 향상 연구</h3>\n<p class=\"paper-authors\" lang=\"ko\"><strong>안준수</strong>, 복주희</p>\n<div>한국통신학회 2026년도 하계종합학술발표회</div>\n<div>2026년 6월 19일 · 해비치 호텔&amp;리조트 제주 · 제1저자 · 포스터 <strong>36A-P-71</strong></div>\n<p class=\"paper-summary\">LiDAR·IMU를 활용한 가변지상고 구조를 설계했습니다. Isaac Sim에서 고정형과 비교하기 위한 실험 계획과 평가지표를 제안했습니다.</p>\n<p><a href=\"https://conf.kics.or.kr/2026s/downloadProgram?type=program#page=140\">한국통신학회 공식 프로그램 · 포스터 36A-P-71</a></p></article>",
      "category": "research"
    },
    "induction-patent": {
      "title": "입체 가열식 인덕션레인지",
      "meta": "대한민국 등록특허 제10-2390823호 · 공동발명자 안준수 · 등록 당시 특허권자 한남대학교 산학협력단",
      "body": "<article class=\"row\"><h3>입체 가열식 인덕션레인지</h3>\n<p class=\"meta\">대한민국 등록특허 제10-2390823호 · 공동발명자 안준수 · 등록 당시 특허권자 한남대학교 산학협력단</p>\n<p>조리용기의 바닥과 옆면에 함께 열을 전달하는 구조입니다. 용기를 올리면 무게에 눌린 가열볼이 스프링을 따라 내려가고, 아래쪽 받침전극에 전기가 공급됩니다. 이때 회전전극이 옆 가열볼의 지지바와 연결됩니다. 용기 가장자리에서 눌리지 않은 이웃 가열볼은 높은 위치에 남아 옆면을 가열합니다.</p>\n<details open=\"\"><summary>등록 정보와 청구 범위</summary><p>출원번호 10-2021-0005640 · 출원일 2021.01.15 · 등록일 2022.04.21 · 공고일 2022.04.25</p><p>청구항 1은 스프링으로 지지되는 가열볼과 받침전극, 청구항 2는 회전전극을 통한 이웃 가열볼의 연결을 다룹니다. 청구항 3은 가열볼이 내려가는 깊이를 2 cm로 한정합니다. 공보의 도 7에서 용기가 볼을 누른 상태를 볼 수 있습니다.</p><p><a href=\"https://patents.google.com/patent/KR102390823B1/ko\">한국어 특허 공보 및 도면 보기</a></p></details></article>",
      "category": "research"
    },
    "ait-best-paper": {
      "title": "AIT2026 국제학술대회",
      "meta": "2026.01.12 · Best Paper Award · KIIS 학회",
      "body": "<p class=\"meta\">2026.01.12 · Best Paper Award · KIIS 학회</p><p>차량 손상 분할 및 견적 예측 연구를 제1저자로 구두 발표했습니다.</p>",
      "category": "awards"
    },
    "mobility-paper": {
      "title": "미래모빌리티학과 학술대회",
      "meta": "2025.11.28 · 장려논문상 · 고려대학교 세종 SW중심사업단",
      "body": "<p class=\"meta\">2025.11.28 · 장려논문상 · 고려대학교 세종 SW중심사업단</p><p>CarPick 파이프라인을 고도화해 학과 학술대회에 논문을 제출하고 구두 발표했습니다.</p>",
      "category": "awards"
    },
    "capstone": {
      "title": "2025-2학기 기업연계형 캡스톤디자인 경진대회",
      "meta": "2025.11.26 · 최우수상 · 세종SW중심대학사업단",
      "body": "<p class=\"meta\">2025.11.26 · 최우수상 · 세종SW중심대학사업단</p><p>CarPick의 손상 분할·수리비 예측 파이프라인과 모바일 웹 데모로 수상했습니다.</p>",
      "category": "awards"
    },
    "dsc-ai": {
      "title": "DSC 공유대학 생성형 AI 분석 경진대회",
      "meta": "최우수상 · 팀 8bit · DSC 공유대학 · 상장 2025.01.24",
      "body": "<p class=\"meta\">최우수상 · 팀 8bit · DSC 공유대학 · 상장 2025.01.24</p><p>Python·Power BI로 대전시 교통약자 이동 수요를 분석했습니다. 서구의 장애인 인구 집중도 28.63%와 콜택시 약 714대 증차 필요성을 분석 결과로 제시하고, 차고지 입지와 저상버스 노선을 제안했습니다.</p>",
      "category": "awards"
    },
    "mobility-big-data": {
      "title": "2024 모빌리티 빅데이터 활용 공모전",
      "meta": "2025.01.13 · 우수상 · 세종SW중심대학사업단",
      "body": "<p class=\"meta\">2025.01.13 · 우수상 · 세종SW중심대학사업단</p><p>세종시 버스 승하차 기록과 정류장 GPS로 수요 거점 15곳을 선정했습니다. OpenStreetMap 도로망과 TSP로 지하철 순환 노선을 설계하고 Folium으로 시각화했습니다.</p>",
      "category": "awards"
    },
    "expert-lectures": {
      "title": "전문가특강 프로그램 우수학생 선발",
      "meta": "2025.01.03 · 최우수상 · 세종SW중심대학사업단",
      "body": "<p class=\"meta\">2025.01.03 · 최우수상 · 세종SW중심대학사업단</p><p>모빌리티·SW 전문가 특강의 교육 효과와 전공 과정 연계성을 분석하고 프로그램 개선안을 담은 보고서를 작성했습니다.</p>",
      "category": "awards"
    },
    "mobility-driving": {
      "title": "2024 미래모 자율주행 경진대회 lite",
      "meta": "2024.12.06 · 최우수상(2등) · 팀 123",
      "body": "<p class=\"meta\">2024.12.06 · 최우수상(2등) · 팀 123</p><p>팀 123의 일원으로 출전해 최우수상(2등)을 받았습니다.</p><p>WEGO LIMO에서 2D LiDAR 지도를 만들고 카메라 신호등·QR 인식 결과에 따라 YAML 웨이포인트를 선택해 주차까지 완주했습니다.</p><p><a href=\"https://gup.korea.ac.kr/bbs/am/610/254139/artclView.do\">미래모빌리티학과 공식 심사결과 (2024.12.11)</a></p>",
      "category": "awards"
    },
    "mobility-hub": {
      "title": "2024 미래모빌리티 허브 아이디어 공모전",
      "meta": "2024.09.26 · 우수상 · 모빌리티 ICT 사업본부 자율주행시스템사업단",
      "body": "<p class=\"meta\">2024.09.26 · 우수상 · 모빌리티 ICT 사업본부 자율주행시스템사업단</p><p>공공시설 응급 대응 로봇 ResQ를 기획했습니다. AED 전달과 화상 CPR 안내, 열화상·연기 감지와 대피 안내를 LiDAR SLAM 및 다중 로봇 관제와 연결했습니다.</p>",
      "category": "awards"
    },
    "abc-excellence": {
      "title": "ABC 부트캠프 우수참여자",
      "meta": "2024.08.29 · 우수 수료 · 유클리드소프트·고용노동부·대한상공회의소",
      "body": "<p class=\"meta\">2024.08.29 · 우수 수료 · 유클리드소프트·고용노동부·대한상공회의소</p><p>4기 데이터탐험가 과정에서 데이터 정제·시각화, 예측·분류 프로젝트를 수행해 우수참여자로 선정됐습니다.</p>",
      "category": "awards"
    },
    "mobility-research": {
      "title": "미래모빌리티 리서치 아이디어 공모전",
      "meta": "2024.05.21 · 최우수상 · 모빌리티 ICT 사업본부 자율주행시스템사업단",
      "body": "<p class=\"meta\">2024.05.21 · 최우수상 · 모빌리티 ICT 사업본부 자율주행시스템사업단</p><p>기존 차량에 센서를 탈부착하는 자율주행 전환 방식을 제안했습니다. RTK-GNSS·INS 조향, 운전자 모니터링, 사각지대 감지, 사고 경고와 OTA 업데이트 구조를 설계했습니다.</p>",
      "category": "awards"
    },
    "hannam-review": {
      "title": "한남 특성화 모니터링단",
      "meta": "2024.02.06 · 최우수상 · 한남대학교",
      "body": "<p class=\"meta\">2024.02.06 · 최우수상 · 한남대학교</p><p>SW 교육과 실습 환경을 점검하고 팀 구성부터 피칭까지 8주 과정의 크로스협업 아이디어 경진대회를 기획했습니다. 예산 742만 원과 홍보 계획을 제안했습니다.</p>",
      "category": "awards"
    },
    "daejeon-startup": {
      "title": "2023년 대전 지역사회 문제해결형 창업 아이디어 경진대회",
      "meta": "2023.11.21 · 우수상 · 대전권 대학연합 산학협력 협의체",
      "body": "<p class=\"meta\">2023.11.21 · 우수상 · 대전권 대학연합 산학협력 협의체</p><p>Cozy Link를 기획해 스마트폰 GPS와 교통신호기를 연동하고 고령 보행자의 속도에 맞춰 횡단 시간을 연장하는 방식을 제안했습니다.</p>",
      "category": "awards"
    },
    "onestop-award": {
      "title": "One-Stop 한남커리어 내비게이션 로드맵 공모전",
      "meta": "2023.10.26 · 우수상 · 한남대학교",
      "body": "<p class=\"meta\">2023.10.26 · 우수상 · 한남대학교</p><p>교수·현직자 인터뷰와 SWOT 분석을 바탕으로 AI PM 직무에 필요한 기술·사업·UX 역량과 학부 4개년 실행 계획을 설계했습니다.</p>",
      "category": "awards"
    },
    "convergence-essay": {
      "title": "융합교육과정 수기 공모전",
      "meta": "[공식 수상 명칭·날짜 확인]",
      "body": "<p class=\"meta\">[공식 수상 명칭·날짜 확인]</p><p>융합교육과정 수기 관련 수상 이력.</p>",
      "category": "awards"
    },
    "activity-group-1-1": {
      "title": "필드로봇실험실 학부연구생",
      "meta": "고려대학교 · 2024.10–2026.02",
      "body": "<article class=\"row\"><h3>필드로봇실험실 학부연구생</h3><p class=\"meta\">고려대학교 · 2024.10–2026.02</p><p>LH 테스트베드와 전기노면청소차 실증을 지원하고 차량 손상 연구 및 AIT2026 발표에 참여했습니다. 노면 위험 요소 인식과 CarPick의 세부 역할은 프로젝트에 수록했습니다.</p></article>",
      "category": "activities"
    },
    "activity-group-1-2": {
      "title": "한국자율주행산업협회 제4기 카미버디",
      "meta": "",
      "body": "<article class=\"row\"><h3>한국자율주행산업협회 제4기 카미버디</h3><p>워크버디 · 기업탐방과 자율주행버스 현장 취재, 협회 SNS 콘텐츠 제작에 참여했습니다. <a href=\"about.html#kaami-intern\">인프라지원팀 인턴 경력 보기</a></p></article>",
      "category": "activities"
    },
    "activity-group-1-3": {
      "title": "미래모빌리티학과 교육조교",
      "meta": "고려대학교 · 2025.03–2025.12",
      "body": "<article class=\"row\"><h3>미래모빌리티학과 교육조교</h3><p class=\"meta\">고려대학교 · 2025.03–2025.12</p><p>자율주행기반기술PBL(3–6월)에서 센서 인터페이스·제어 디버깅을 지도했습니다. 로봇설계/주행PBL(9–12월)에서는 조립, 모터 드라이버, ROS 제어를 지원했습니다. 두 과목의 실기 트랙 제작, 채점, 피드백을 담당했습니다.</p></article>",
      "category": "activities"
    },
    "activity-group-1-4": {
      "title": "ABC 부트캠프 4기 데이터탐험가",
      "meta": "유클리드소프트 · 2024.07–08 · 참가자",
      "body": "<article class=\"row\"><h3>ABC 부트캠프 4기 데이터탐험가</h3><p class=\"meta\">유클리드소프트 · 2024.07–08 · 참가자</p><p>데이터 전처리, EDA, 혼동행렬과 F1 점수를 학습했습니다. 교육 프로젝트에서 아동 안면 이미지 2,940장으로 ASD 관련 데이터셋의 라벨 분류를 실습했습니다. 영상 증강과 4개 합성곱 블록, Dropout을 적용한 CNN의 테스트셋 분류 정확도는 81.67%였습니다.</p></article>",
      "category": "activities"
    },
    "activity-group-1-5": {
      "title": "ABC 부트캠프 4기 공식 서포터즈",
      "meta": "유클리드소프트 · 2024.07–08",
      "body": "<article class=\"row\"><h3>ABC 부트캠프 4기 공식 서포터즈</h3><p class=\"meta\">유클리드소프트 · 2024.07–08</p><p>학습 현장과 교육생 인터뷰를 공식 블로그에 담고 최종 발표회 9개 팀의 AI·빅데이터 프로젝트를 취재했습니다.</p></article>",
      "category": "activities"
    },
    "activity-group-1-6": {
      "title": "제1기 한남 특성화 모니터링단",
      "meta": "한남대학교 스마트SW인재양성사업단 · 2023.11–2024.01",
      "body": "<article class=\"row\"><h3>제1기 한남 특성화 모니터링단</h3><p class=\"meta\">한남대학교 스마트SW인재양성사업단 · 2023.11–2024.01</p><p>스마트 융합 정기 세미나와 서울 코엑스 Soft Wave 참관 프로그램을 평가해 2024년 1월 14일 결과보고서를 작성했습니다. 학과 간 교류를 위한 크로스협업 아이디어 경진대회를 제안하고, 4인 팀 구성과 멘토 매칭, 비즈니스 모델 개발, 8주 운영 일정과 예산안 742만 원을 설계했습니다.</p></article>",
      "category": "activities"
    },
    "activity-group-1-7": {
      "title": "싱가포르 창업 교류",
      "meta": "싱가포르 · 2024.01.08–01.12",
      "body": "<article class=\"row\"><h3>싱가포르 창업 교류</h3><p class=\"meta\">싱가포르 · 2024.01.08–01.12</p><p>대전권 창업아이디어 공모전 수상으로 대학연합 대표단에 선발됐습니다. SMI·싱가포르경영대(SMU) 현지 교류에서 기존 긴급차량 우선신호망을 활용한 보행 안전 아이디어를 영어로 발표했습니다. 프로그램 기간 중 한남대 LINC3.0사업단은 싱가포르 SMI, 대전대, 충남대와 산학연 협력 업무협약을 체결했습니다.</p><p><a href=\"https://www.civilreporter.co.kr/news/articleView.html?idxno=316635\">싱가포르 창업 교류 관련 기사 보기</a></p></article>",
      "category": "activities"
    },
    "activity-group-1-8": {
      "title": "파이썬프로그래밍 II 교육조교 · 시니어메이트(실습 도우미)",
      "meta": "한남대학교 · 2023.09–12",
      "body": "<article class=\"row\"><h3>파이썬프로그래밍 II 교육조교 · 시니어메이트(실습 도우미)</h3><p class=\"meta\">한남대학교 · 2023.09–12</p><p>9월에는 변수·연산자와 반복문 실습 자료를 만들고 분반별 과제를 검토했습니다. 10월에는 클래스 문제와 중간고사 대비 연습문제 20개를 제작했습니다. 11월에는 ATM 프로그램 과제에 피드백을 주고, 12월에는 pandas 조별과제 검토와 기말 코딩 시험의 답안·채점 기준 작성을 맡았습니다.</p></article>",
      "category": "activities"
    },
    "activity-group-1-9": {
      "title": "파이썬프로그래밍 II 멘토",
      "meta": "한남대학교 · 2023.09–12 · 교수 추천",
      "body": "<article class=\"row\"><h3>파이썬프로그래밍 II 멘토</h3><p class=\"meta\">한남대학교 · 2023.09–12 · 교수 추천</p><p>선수과목 미이수 학생 9명을 대상으로 매주 자료와 연습문제를 만들고 라이브 코딩·개별 코드 리뷰를 진행했습니다.</p></article>",
      "category": "activities"
    },
    "activity-group-1-10": {
      "title": "한남대학교 AI융합학과 학생회 기획국장",
      "meta": "2023.01–2023.12",
      "body": "<article class=\"row\"><h3>한남대학교 AI융합학과 학생회 기획국장</h3><p class=\"meta\">2023.01–2023.12</p><p>MT, 연합 체육대회, 축제, 신입생 오리엔테이션을 기획했습니다. 예산·정산, 인력 배치, 협력업체 조율, 안전 계획과 사후 설문·인수인계를 맡았습니다.</p></article>",
      "category": "activities"
    },
    "activity-group-1-11": {
      "title": "육군 무선장비정비",
      "meta": "2021.01–2022.07 · 병장 만기전역",
      "body": "<article class=\"row\"><h3>육군 무선장비정비</h3><p class=\"meta\">2021.01–2022.07 · 병장 만기전역</p></article>",
      "category": "activities"
    },
    "activity-group-2-1": {
      "title": "딥러닝의 기초",
      "meta": "NVIDIA Deep Learning Institute · 강사 진행 과정 · 수료 인증서 발급 2024.08.09",
      "body": "<article class=\"row\"><h3>딥러닝의 기초</h3><p class=\"meta\">NVIDIA Deep Learning Institute · 강사 진행 과정 · 수료 인증서 발급 2024.08.09</p></article>",
      "category": "activities"
    },
    "activity-group-2-2": {
      "title": "트랜스포머 기반 자연어 처리 애플리케이션 구축",
      "meta": "NVIDIA Deep Learning Institute · 강사 진행 과정 · 수료 인증서 발급 2024.08.12",
      "body": "<article class=\"row\"><h3>트랜스포머 기반 자연어 처리 애플리케이션 구축</h3><p class=\"meta\">NVIDIA Deep Learning Institute · 강사 진행 과정 · 수료 인증서 발급 2024.08.12</p></article>",
      "category": "activities"
    },
    "activity-group-2-3": {
      "title": "DSAC M1 · Data Programming",
      "meta": "한국생산성본부 · 2024.05 · 30시간",
      "body": "<article class=\"row\"><h3>DSAC M1 · Data Programming</h3><p>2024년 1학기 「ChatGPT 이해를 위한 DSAC 데이터분석 인증/자격 취득 과정(M1)」 수료.</p><p class=\"meta\">한국생산성본부 · 2024.05 · 30시간</p><p>Pandas·NumPy로 정형 데이터를 수집·정제하고 기초 통계 분석을 실습했습니다.</p></article>",
      "category": "activities"
    },
    "activity-group-2-4": {
      "title": "DSAC M7 · Smart Energy AI Software Academy (SEAT-1)",
      "meta": "한국생산성본부 · 2024.01 · 30시간",
      "body": "<article class=\"row\"><h3>DSAC M7 · Smart Energy AI Software Academy (SEAT-1)</h3><p class=\"meta\">한국생산성본부 · 2024.01 · 30시간</p><p>에너지 소비·발전 시계열을 전처리하고 지도학습 예측 모델을 구성했습니다.</p></article>",
      "category": "activities"
    },
    "activity-group-2-5": {
      "title": "DSAC M7 · Smart Energy AI Software Academy (SEAT-2)",
      "meta": "한국생산성본부 · 2024.01 · 30시간",
      "body": "<article class=\"row\"><h3>DSAC M7 · Smart Energy AI Software Academy (SEAT-2)</h3><p class=\"meta\">한국생산성본부 · 2024.01 · 30시간</p><p>신경망 회귀 파이프라인을 구축하고 MAE·RMSE·R²와 하이퍼파라미터 튜닝을 학습했습니다.</p></article>",
      "category": "activities"
    },
    "activity-group-2-6": {
      "title": "Data-Driven Design",
      "meta": "유클리드소프트·공생 · 2024.09 · 6시간",
      "body": "<article class=\"row\"><h3>Data-Driven Design</h3><p class=\"meta\">유클리드소프트·공생 · 2024.09 · 6시간</p><p>사용자 데이터와 행동 로그로 문제를 정의하고 UX와 서비스를 설계하는 방법을 학습했습니다.</p></article>",
      "category": "activities"
    },
    "activity-group-2-7": {
      "title": "AWS Certified AI Practitioner (AIF) 자격 대비",
      "meta": "넥스트클라우드 · 2025.11 · 6시간",
      "body": "<article class=\"row\"><h3>AWS Certified AI Practitioner (AIF) 자격 대비</h3><p class=\"meta\">넥스트클라우드 · 2025.11 · 6시간</p><p>AWS AI·ML, 생성형 AI, 책임 있는 AI와 보안 영역을 학습하고 모의고사를 풀었습니다.</p></article>",
      "category": "activities"
    },
    "courses-2025-2-1": {
      "title": "이공계 기초과목 온라인 강좌 · 기초 물리학",
      "meta": "전공·학습·문화",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 2학기 비교과 프로그램</p><p>이공계 기초과목 온라인 강좌 · 기초 물리학</p>",
      "category": "activities"
    },
    "courses-2025-2-2": {
      "title": "KUS 크림슨 예술 공연 시리즈",
      "meta": "전공·학습·문화",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 2학기 비교과 프로그램</p><p>KUS 크림슨 예술 공연 시리즈</p>",
      "category": "activities"
    },
    "courses-2025-2-3": {
      "title": "CTL 공모전 · 좋은 강의 에세이",
      "meta": "전공·학습·문화",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 2학기 비교과 프로그램</p><p>CTL 공모전 · 좋은 강의 에세이</p>",
      "category": "activities"
    },
    "courses-2025-2-4": {
      "title": "면접PASS 1회차 · 2025 기업별 면접트렌드 공개(면접 합격 전략 첫걸음)",
      "meta": "취업·공공기관 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 2학기 비교과 프로그램</p><p>면접PASS 1회차 · 2025 기업별 면접트렌드 공개(면접 합격 전략 첫걸음)</p>",
      "category": "activities"
    },
    "courses-2025-2-5": {
      "title": "면접PASS 2회차 · 면접 유형별 합격 공식(평가 요소 맞춤 대비 전략)",
      "meta": "취업·공공기관 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 2학기 비교과 프로그램</p><p>면접PASS 2회차 · 면접 유형별 합격 공식(평가 요소 맞춤 대비 전략)</p>",
      "category": "activities"
    },
    "courses-2025-2-6": {
      "title": "면접PASS 4회차 · 사기업 면접 합격 사례 분석(인문상경·이공계열 맞춤 준비전략)",
      "meta": "취업·공공기관 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 2학기 비교과 프로그램</p><p>면접PASS 4회차 · 사기업 면접 합격 사례 분석(인문상경·이공계열 맞춤 준비전략)</p>",
      "category": "activities"
    },
    "courses-2025-2-7": {
      "title": "면접PASS 5회차 · 1분 자기소개와 기본질문 5종 마스터(기본질문별 강점 스토리 완성법)",
      "meta": "취업·공공기관 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 2학기 비교과 프로그램</p><p>면접PASS 5회차 · 1분 자기소개와 기본질문 5종 마스터(기본질문별 강점 스토리 완성법)</p>",
      "category": "activities"
    },
    "courses-2025-2-8": {
      "title": "공기업 완벽대비 특강 5차 · 직무기술서 완벽 분석 및 경험 정리 노하우",
      "meta": "취업·공공기관 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 2학기 비교과 프로그램</p><p>공기업 완벽대비 특강 5차 · 직무기술서 완벽 분석 및 경험 정리 노하우</p>",
      "category": "activities"
    },
    "courses-2025-2-9": {
      "title": "청년고용정책 골든벨 경진대회 2차",
      "meta": "취업·공공기관 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 2학기 비교과 프로그램</p><p>청년고용정책 골든벨 경진대회 2차</p>",
      "category": "activities"
    },
    "courses-2025-2-10": {
      "title": "미래모빌리티학과 · 공인자격증 성취 프로그램",
      "meta": "전공성취 장학 프로그램",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 2학기 비교과 프로그램</p><p>미래모빌리티학과 · 공인자격증 성취 프로그램</p>",
      "category": "activities"
    },
    "courses-2025-2-11": {
      "title": "미래모빌리티학과 · 논문·특허·SW 프로그램·학술지 프로그램",
      "meta": "전공성취 장학 프로그램",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 2학기 비교과 프로그램</p><p>미래모빌리티학과 · 논문·특허·SW 프로그램·학술지 프로그램</p>",
      "category": "activities"
    },
    "courses-2025-1-1": {
      "title": "이공계 기초과목 온라인 강좌 · 기초 화학",
      "meta": "전공·교육 지원",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 1학기 비교과 프로그램</p><p>이공계 기초과목 온라인 강좌 · 기초 화학</p>",
      "category": "activities"
    },
    "courses-2025-1-2": {
      "title": "SEMO Class TA 역량강화 프로그램",
      "meta": "전공·교육 지원",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 1학기 비교과 프로그램</p><p>SEMO Class TA 역량강화 프로그램</p>",
      "category": "activities"
    },
    "courses-2025-1-3": {
      "title": "1차 · 계열별 보고서 작성 전략(이공계 글쓰기 전략)",
      "meta": "학습법특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 1학기 비교과 프로그램</p><p>1차 · 계열별 보고서 작성 전략(이공계 글쓰기 전략)</p>",
      "category": "activities"
    },
    "courses-2025-1-4": {
      "title": "2차 · 계열별 보고서 작성 전략(인문·사회계 글쓰기 전략)",
      "meta": "학습법특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 1학기 비교과 프로그램</p><p>2차 · 계열별 보고서 작성 전략(인문·사회계 글쓰기 전략)</p>",
      "category": "activities"
    },
    "courses-2025-1-5": {
      "title": "3차 · 학업스트레스 관리 전략",
      "meta": "학습법특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 1학기 비교과 프로그램</p><p>3차 · 학업스트레스 관리 전략</p>",
      "category": "activities"
    },
    "courses-2025-1-6": {
      "title": "4차 · 집중력·기억력 향상 전략",
      "meta": "학습법특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 1학기 비교과 프로그램</p><p>4차 · 집중력·기억력 향상 전략</p>",
      "category": "activities"
    },
    "courses-2025-1-7": {
      "title": "5차 · 시험 준비 전략",
      "meta": "학습법특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 1학기 비교과 프로그램</p><p>5차 · 시험 준비 전략</p>",
      "category": "activities"
    },
    "courses-2025-1-8": {
      "title": "6차 · 대외활동 우수사례(프레젠테이션 경진대회 대상 당선작)",
      "meta": "학습법특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 1학기 비교과 프로그램</p><p>6차 · 대외활동 우수사례(프레젠테이션 경진대회 대상 당선작)</p>",
      "category": "activities"
    },
    "courses-2025-1-9": {
      "title": "대학일자리플러스센터 · 4·5·6회차 수료",
      "meta": "해외취업대비 프로그램",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 1학기 비교과 프로그램</p><p>대학일자리플러스센터 · 4·5·6회차 수료</p>",
      "category": "activities"
    },
    "courses-2025-1-10": {
      "title": "학생복지처 미래인재 포인트 장학금 신청 프로그램",
      "meta": "장학 관련 프로그램",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 1학기 비교과 프로그램</p><p>학생복지처 미래인재 포인트 장학금 신청 프로그램</p>",
      "category": "activities"
    },
    "courses-2025-1-11": {
      "title": "미래모빌리티학과 · 논문·특허·SW 프로그램 혹은 학과 연구보고서(Term Project) 전공성취 장학금 프로그램",
      "meta": "장학 관련 프로그램",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 1학기 비교과 프로그램</p><p>미래모빌리티학과 · 논문·특허·SW 프로그램 혹은 학과 연구보고서(Term Project) 전공성취 장학금 프로그램</p>",
      "category": "activities"
    },
    "courses-2025-1-12": {
      "title": "미래모빌리티학과 · 공인자격증 성취 프로그램 전공성취 장학금",
      "meta": "장학 관련 프로그램",
      "body": "<p>고려대학교 세종캠퍼스 · 2025년 1학기 비교과 프로그램</p><p>미래모빌리티학과 · 공인자격증 성취 프로그램 전공성취 장학금</p>",
      "category": "activities"
    },
    "courses-2024-1-1": {
      "title": "이공계 기초과목 온라인 강좌 · 기초 공업수학",
      "meta": "데이터 분석·이공계",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>이공계 기초과목 온라인 강좌 · 기초 공업수학</p>",
      "category": "activities"
    },
    "courses-2024-1-2": {
      "title": "이공계 기초과목 온라인 강좌 · 기초 물리학",
      "meta": "데이터 분석·이공계",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>이공계 기초과목 온라인 강좌 · 기초 물리학</p>",
      "category": "activities"
    },
    "courses-2024-1-3": {
      "title": "IT특강 수강 후기 공모전 · DSAC-M1",
      "meta": "데이터 분석·이공계",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>IT특강 수강 후기 공모전 · DSAC-M1</p>",
      "category": "activities"
    },
    "courses-2024-1-4": {
      "title": "1차 · MBTI 활용 효과적인 의사소통과 갈등 해결",
      "meta": "학습법특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>1차 · MBTI 활용 효과적인 의사소통과 갈등 해결</p>",
      "category": "activities"
    },
    "courses-2024-1-5": {
      "title": "2차 · 성공적인 대외 활동 꿀팁",
      "meta": "학습법특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>2차 · 성공적인 대외 활동 꿀팁</p>",
      "category": "activities"
    },
    "courses-2024-1-6": {
      "title": "3차 · 나만의 FC 과목 학습 노하우",
      "meta": "학습법특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>3차 · 나만의 FC 과목 학습 노하우</p>",
      "category": "activities"
    },
    "courses-2024-1-7": {
      "title": "4차 · 효과적인 집중 기억향상 전략",
      "meta": "학습법특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>4차 · 효과적인 집중 기억향상 전략</p>",
      "category": "activities"
    },
    "courses-2024-1-8": {
      "title": "5차 · 전공별 맞춤형 리포트 작성법(인문사회계열·이공계열)",
      "meta": "학습법특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>5차 · 전공별 맞춤형 리포트 작성법(인문사회계열·이공계열)</p>",
      "category": "activities"
    },
    "courses-2024-1-9": {
      "title": "6차 · 학습동기 UP! 전략",
      "meta": "학습법특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>6차 · 학습동기 UP! 전략</p>",
      "category": "activities"
    },
    "courses-2024-1-10": {
      "title": "1회차 · 인천국제공항공사 사무직",
      "meta": "여대생프로그램 현직자 직무특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>1회차 · 인천국제공항공사 사무직</p>",
      "category": "activities"
    },
    "courses-2024-1-11": {
      "title": "2회차 · NH농협은행 행원과 알아보는 금융권 취업 전략",
      "meta": "여대생프로그램 현직자 직무특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>2회차 · NH농협은행 행원과 알아보는 금융권 취업 전략</p>",
      "category": "activities"
    },
    "courses-2024-1-12": {
      "title": "3회차 · 유통 대기업 서비스 기획·MD·마케팅",
      "meta": "여대생프로그램 현직자 직무특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>3회차 · 유통 대기업 서비스 기획·MD·마케팅</p>",
      "category": "activities"
    },
    "courses-2024-1-13": {
      "title": "4회차 · HS애드 광고 대행사 AE의 업무",
      "meta": "여대생프로그램 현직자 직무특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>4회차 · HS애드 광고 대행사 AE의 업무</p>",
      "category": "activities"
    },
    "courses-2024-1-14": {
      "title": "5회차 · 통신사 데이터 엔지니어의 일상",
      "meta": "여대생프로그램 현직자 직무특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>5회차 · 통신사 데이터 엔지니어의 일상</p>",
      "category": "activities"
    },
    "courses-2024-1-15": {
      "title": "6회차 · 카카오뱅크 예비 백엔드 개발자를 위한 공부법",
      "meta": "여대생프로그램 현직자 직무특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>6회차 · 카카오뱅크 예비 백엔드 개발자를 위한 공부법</p>",
      "category": "activities"
    },
    "courses-2024-1-16": {
      "title": "7회차 · 아시아나항공 객실승무원이 알려주는 항공사 A to Z",
      "meta": "여대생프로그램 현직자 직무특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>7회차 · 아시아나항공 객실승무원이 알려주는 항공사 A to Z</p>",
      "category": "activities"
    },
    "courses-2024-1-17": {
      "title": "8회차 · 한국백신 무균공정, QC에서 QA까지",
      "meta": "여대생프로그램 현직자 직무특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>8회차 · 한국백신 무균공정, QC에서 QA까지</p>",
      "category": "activities"
    },
    "courses-2024-1-18": {
      "title": "채용박람회 참가지원 · 취준생 One-day Class 현직자 멘토링",
      "meta": "진로·채용 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>채용박람회 참가지원 · 취준생 One-day Class 현직자 멘토링</p>",
      "category": "activities"
    },
    "courses-2024-1-19": {
      "title": "대학일자리플러스센터 해외취업대비 프로그램 · 1~6회차 수료",
      "meta": "진로·채용 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>대학일자리플러스센터 해외취업대비 프로그램 · 1~6회차 수료</p>",
      "category": "activities"
    },
    "courses-2024-1-20": {
      "title": "고저스! 챌린지 · 미래설계 로드맵",
      "meta": "진로·채용 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>고저스! 챌린지 · 미래설계 로드맵</p>",
      "category": "activities"
    },
    "courses-2024-1-21": {
      "title": "아웃리치 · 방구석상담실",
      "meta": "진로·채용 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>아웃리치 · 방구석상담실</p>",
      "category": "activities"
    },
    "courses-2024-1-22": {
      "title": "자소서PASS 3차 · 합격을 부르는 입사서류 작성법",
      "meta": "진로·채용 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>자소서PASS 3차 · 합격을 부르는 입사서류 작성법</p>",
      "category": "activities"
    },
    "courses-2024-1-23": {
      "title": "면접PASS · 공공기관 맞춤형 면접전략",
      "meta": "진로·채용 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>면접PASS · 공공기관 맞춤형 면접전략</p>",
      "category": "activities"
    },
    "courses-2024-1-24": {
      "title": "면접PASS · 대기업 맞춤형 면접전략",
      "meta": "진로·채용 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>면접PASS · 대기업 맞춤형 면접전략</p>",
      "category": "activities"
    },
    "courses-2024-1-25": {
      "title": "면접PASS · 면접질문별 경험 답변전략",
      "meta": "진로·채용 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>면접PASS · 면접질문별 경험 답변전략</p>",
      "category": "activities"
    },
    "courses-2024-1-26": {
      "title": "공기업 완벽대비 · 공공기관 면접전략",
      "meta": "진로·채용 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>공기업 완벽대비 · 공공기관 면접전략</p>",
      "category": "activities"
    },
    "courses-2024-1-27": {
      "title": "공기업 완벽대비 · 공공기관 입사지원서 작성법",
      "meta": "진로·채용 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>공기업 완벽대비 · 공공기관 입사지원서 작성법</p>",
      "category": "activities"
    },
    "courses-2024-1-28": {
      "title": "공기업 완벽대비 · 공공기관 취업전략",
      "meta": "진로·채용 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>공기업 완벽대비 · 공공기관 취업전략</p>",
      "category": "activities"
    },
    "courses-2024-1-29": {
      "title": "학생복지처 미래인재 포인트 장학금 신청",
      "meta": "장학 프로그램",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 1학기 비교과 프로그램</p><p>학생복지처 미래인재 포인트 장학금 신청</p>",
      "category": "activities"
    },
    "university-courses-1": {
      "title": "KUS-Debate 온라인 강좌 1차 · 토론 수업의 기본(토론의 기본이론 및 준비방법) · 2025.02.13 발급",
      "meta": "세종교육혁신원 수료인증서 발급일 기준",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 하계 비교과 강좌</p><p>KUS-Debate 온라인 강좌 1차 · 토론 수업의 기본(토론의 기본이론 및 준비방법) · 2025.02.13 발급</p>",
      "category": "activities"
    },
    "university-courses-2": {
      "title": "KUS-Debate 온라인 강좌 2차 · 토론 수업의 기본(토론의 실제) · 2025.02.13 발급",
      "meta": "세종교육혁신원 수료인증서 발급일 기준",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 하계 비교과 강좌</p><p>KUS-Debate 온라인 강좌 2차 · 토론 수업의 기본(토론의 실제) · 2025.02.13 발급</p>",
      "category": "activities"
    },
    "university-courses-3": {
      "title": "학습법특강 1차 · MBTI 활용 여름방학 슬기로운 학습생활(학습유형찾기) · 2025.02.14 발급",
      "meta": "세종교육혁신원 수료인증서 발급일 기준",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 하계 비교과 강좌</p><p>학습법특강 1차 · MBTI 활용 여름방학 슬기로운 학습생활(학습유형찾기) · 2025.02.14 발급</p>",
      "category": "activities"
    },
    "university-courses-4": {
      "title": "이공계 기초과목 온라인 강좌 · 기초 미분적분학 · 2025.02.13 발급",
      "meta": "세종교육혁신원 수료인증서 발급일 기준",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 하계 비교과 강좌</p><p>이공계 기초과목 온라인 강좌 · 기초 미분적분학 · 2025.02.13 발급</p>",
      "category": "activities"
    },
    "courses-2024-2-1": {
      "title": "이공계 기초과목 온라인 강좌 · 기초 미분적분학",
      "meta": "전공·기업 탐방",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 2학기 비교과 프로그램</p><p>이공계 기초과목 온라인 강좌 · 기초 미분적분학</p>",
      "category": "activities"
    },
    "courses-2024-2-2": {
      "title": "미래모빌리티학과 비교과 · 논문·특허·SW 프로그램 또는 학과 연구보고서(Term Project) 전공성취 장학금 프로그램",
      "meta": "전공·기업 탐방",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 2학기 비교과 프로그램</p><p>미래모빌리티학과 비교과 · 논문·특허·SW 프로그램 또는 학과 연구보고서(Term Project) 전공성취 장학금 프로그램</p>",
      "category": "activities"
    },
    "courses-2024-2-3": {
      "title": "세종시 강소기업 우수기업탐방",
      "meta": "전공·기업 탐방",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 2학기 비교과 프로그램</p><p>세종시 강소기업 우수기업탐방</p>",
      "category": "activities"
    },
    "courses-2024-2-4": {
      "title": "1회차 · 제주항공 승무원이 알려주는 항공사 A to Z",
      "meta": "여대생프로그램 현직자 직무특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 2학기 비교과 프로그램</p><p>1회차 · 제주항공 승무원이 알려주는 항공사 A to Z</p>",
      "category": "activities"
    },
    "courses-2024-2-5": {
      "title": "2회차 · 종합 광고 대행사, AE 직무의 이해",
      "meta": "여대생프로그램 현직자 직무특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 2학기 비교과 프로그램</p><p>2회차 · 종합 광고 대행사, AE 직무의 이해</p>",
      "category": "activities"
    },
    "courses-2024-2-6": {
      "title": "3회차 · 국민연금공단 사무직, 취업을 위한 공부법",
      "meta": "여대생프로그램 현직자 직무특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 2학기 비교과 프로그램</p><p>3회차 · 국민연금공단 사무직, 취업을 위한 공부법</p>",
      "category": "activities"
    },
    "courses-2024-2-7": {
      "title": "4회차 · GS리테일 서비스 상품 MD",
      "meta": "여대생프로그램 현직자 직무특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 2학기 비교과 프로그램</p><p>4회차 · GS리테일 서비스 상품 MD</p>",
      "category": "activities"
    },
    "courses-2024-2-8": {
      "title": "7회차 · 국내 대형 백화점 MD·기획·영업관리 직무",
      "meta": "여대생프로그램 현직자 직무특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 2학기 비교과 프로그램</p><p>7회차 · 국내 대형 백화점 MD·기획·영업관리 직무</p>",
      "category": "activities"
    },
    "courses-2024-2-9": {
      "title": "8회차 · 백엔드 입문자를 위한 현직자 특강",
      "meta": "여대생프로그램 현직자 직무특강",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 2학기 비교과 프로그램</p><p>8회차 · 백엔드 입문자를 위한 현직자 특강</p>",
      "category": "activities"
    },
    "courses-2024-2-10": {
      "title": "공기업 완벽대비 · NCS 직업기초능력 평가",
      "meta": "공공기관·취업 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 2학기 비교과 프로그램</p><p>공기업 완벽대비 · NCS 직업기초능력 평가</p>",
      "category": "activities"
    },
    "courses-2024-2-11": {
      "title": "공기업 완벽대비 · 공공기관 면접전략",
      "meta": "공공기관·취업 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 2학기 비교과 프로그램</p><p>공기업 완벽대비 · 공공기관 면접전략</p>",
      "category": "activities"
    },
    "courses-2024-2-12": {
      "title": "공기업 완벽대비 · 공공기관 입사지원서 작성법",
      "meta": "공공기관·취업 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 2학기 비교과 프로그램</p><p>공기업 완벽대비 · 공공기관 입사지원서 작성법</p>",
      "category": "activities"
    },
    "courses-2024-2-13": {
      "title": "면접PASS · 대기업 맞춤 실전면접전략",
      "meta": "공공기관·취업 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 2학기 비교과 프로그램</p><p>면접PASS · 대기업 맞춤 실전면접전략</p>",
      "category": "activities"
    },
    "courses-2024-2-14": {
      "title": "청년고용정책 골든벨 경진대회 2차",
      "meta": "공공기관·취업 준비",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 2학기 비교과 프로그램</p><p>청년고용정책 골든벨 경진대회 2차</p>",
      "category": "activities"
    },
    "courses-2024-2-15": {
      "title": "학생복지처 미래인재 포인트 장학금 신청 프로그램",
      "meta": "장학 프로그램",
      "body": "<p>고려대학교 세종캠퍼스 · 2024년 2학기 비교과 프로그램</p><p>학생복지처 미래인재 포인트 장학금 신청 프로그램</p>",
      "category": "activities"
    },
    "hannam-courses-1": {
      "title": "2023.09.18 · 대학생활 갓생살기! 「나의 진로설계–커리어 로드맵 특강」 · 취업지원팀",
      "meta": "교육기간 기준 · 수료증 발급일 2023.12.14",
      "body": "<p>한남대학교 · 2023년 진로·취업·SW 프로그램</p><p>2023.09.18 · 대학생활 갓생살기! 「나의 진로설계–커리어 로드맵 특강」 · 취업지원팀</p>",
      "category": "activities"
    },
    "hannam-courses-2": {
      "title": "2023.09.18–10.16 · One-Stop 한남커리어 내비게이션 로드맵 공모전 과정 수료. 10월 26일 본선입상 · 취업지원팀",
      "meta": "교육기간 기준 · 수료증 발급일 2023.12.14",
      "body": "<p>한남대학교 · 2023년 진로·취업·SW 프로그램</p><p>2023.09.18–10.16 · One-Stop 한남커리어 내비게이션 로드맵 공모전 과정 수료. 10월 26일 본선입상 · 취업지원팀 · <a href=\"awards.html#onestop-award\">수상 내역 보기</a></p>",
      "category": "activities"
    },
    "hannam-courses-3": {
      "title": "2023.09 · 내일을 잡아라(My Job, Tomorrow)! 취업 페스티벌(사전신청) · 취업지원팀",
      "meta": "교육기간 기준 · 수료증 발급일 2023.12.14",
      "body": "<p>한남대학교 · 2023년 진로·취업·SW 프로그램</p><p>2023.09 · 내일을 잡아라(My Job, Tomorrow)! 취업 페스티벌(사전신청) · 취업지원팀</p>",
      "category": "activities"
    },
    "hannam-courses-4": {
      "title": "2023.10.25–10.26 · 대전·충청권 일자리 페스티벌 · 취업지원팀",
      "meta": "교육기간 기준 · 수료증 발급일 2023.12.14",
      "body": "<p>한남대학교 · 2023년 진로·취업·SW 프로그램</p><p>2023.10.25–10.26 · 대전·충청권 일자리 페스티벌 · 취업지원팀</p>",
      "category": "activities"
    },
    "hannam-courses-5": {
      "title": "2023.11.07 · 소프트웨어 스마트 융합 정기 세미나 · 스마트SW인재양성사업단 프로그램 · 스마트융합대학 주최",
      "meta": "교육기간 기준 · 수료증 발급일 2023.12.14",
      "body": "<p>한남대학교 · 2023년 진로·취업·SW 프로그램</p><p>2023.11.07 · 소프트웨어 스마트 융합 정기 세미나 · 스마트SW인재양성사업단 프로그램 · 스마트융합대학 주최</p>",
      "category": "activities"
    },
    "skill-1": {
      "title": "프로그래밍·설계",
      "meta": "기초 및 사용 경험",
      "body": "<article class=\"row\"><h3>프로그래밍·설계</h3><p class=\"meta\">기초 및 사용 경험</p><p>Python · SolidWorks 기초. C/C++ 초급(2년), CATIA 초급(1년). Python은 프로젝트, 수업, 멘토링에서 사용했습니다(6년).</p></article>",
      "category": "skills"
    },
    "skill-2": {
      "title": "로봇·AI 개발 환경",
      "meta": "프로젝트 사용 경험",
      "body": "<article class=\"row\"><h3>로봇·AI 개발 환경</h3><p class=\"meta\">프로젝트 사용 경험</p><p>ROS 2, PyTorch/Detectron2, Ubuntu 각 2년. NVIDIA Isaac Sim 입문(1년), AWS 초급(1년). Excel·PowerPoint·Word 사용 경험 10년 이상.</p></article>",
      "category": "skills"
    },
    "skill-3": {
      "title": "외국어",
      "meta": "영어 · 일본어",
      "body": "<article class=\"row\"><h3>외국어</h3><p class=\"meta\">영어 · 일본어</p><p>TOEIC Speaking Intermediate Mid 3(IM3), 130/200점 (2026.09.03 응시). 일본어 회화·독해 Basic, 작문 Beginner.</p></article>",
      "category": "skills"
    },
    "certificate-ai-pot": {
      "title": "AI-POT(AI프롬프트활용능력) 1급",
      "meta": "한국생산성본부 · 2026.12.31",
      "body": "<ul><li>자격종목 · AI-POT(AI프롬프트활용능력)</li><li>취득 등급 · 1급</li><li>발급기관 · 한국생산성본부(KPC)</li><li>취득일 · 2026.12.31</li></ul>",
      "category": "certifications"
    },
    "certificate-1": {
      "title": "AWS Certified AI Practitioner",
      "meta": "Amazon Web Services · 2025.12",
      "body": "<ul><li>발급기관 · Amazon Web Services</li><li>발급일 · 2025.12.03</li><li>유효기간 만료일 · 2028.12.03</li></ul>",
      "category": "certifications"
    },
    "certificate-2": {
      "title": "초경량비행장치 조종자 (무인멀티콥터 1종)",
      "meta": "한국교통안전공단 · 2025.02",
      "body": "<ul><li>한정사항 · 무인멀티콥터 1종</li><li>발급기관 · 한국교통안전공단 (국토교통부 위탁)</li><li>발급일 · 2025.02.14</li></ul>",
      "category": "certifications"
    },
    "certificate-3": {
      "title": "ADsP 데이터분석준전문가",
      "meta": "한국데이터산업진흥원 · 2024.09",
      "body": "<ul><li>발급기관 · 한국데이터산업진흥원</li><li>합격일 · 2024.09.06</li><li>유효기간 · 영구</li></ul>",
      "category": "certifications"
    },
    "certificate-4": {
      "title": "DSAC 3급(프로그래머)",
      "meta": "한국생산성본부 · 2024.06",
      "body": "<ul><li>자격종목 · DSAC 데이터 사이언티스트 자격</li><li>취득 과목 · DSAC 3급(프로그래머)</li><li>발급기관 · 한국생산성본부</li><li>취득일 · 2024.06.10</li></ul>",
      "category": "certifications"
    },
    "certificate-5": {
      "title": "자동차운전면허 1종 보통",
      "meta": "대전지방경찰청 · 2020.09",
      "body": "<ul><li>자동차운전면허 1종 보통 · 대전지방경찰청 · 2020.09</li></ul>",
      "category": "certifications"
    },
    "certificate-6": {
      "title": "딥러닝의 기초",
      "meta": "2024.08.09 발급",
      "body": "<ul><li>딥러닝의 기초 · 2024.08.09 발급 · <a href=\"https://learn.nvidia.com/certificates?id=5aS7EumiTbmx3v4xwE2s0A\">인증서 확인</a></li></ul>",
      "category": "certifications"
    },
    "certificate-7": {
      "title": "트랜스포머 기반 자연어 처리 애플리케이션 구축",
      "meta": "2024.08.12 발급",
      "body": "<ul><li>트랜스포머 기반 자연어 처리 애플리케이션 구축 · 2024.08.12 발급 · <a href=\"https://learn.nvidia.com/certificates?id=sC9zfEGERgeaZADG6H4T-w\">인증서 확인</a></li></ul>",
      "category": "certifications"
    }
  },
  "en": {
    "amet": {
      "title": "AMET Autonomous Driving Competition",
      "meta": "VEHICLE CONTROL",
      "body": "<article class=\"card\"><div class=\"kind\">VEHICLE CONTROL</div><h3>AMET Autonomous Driving Competition</h3><p>Tested driving missions on a physical vehicle, from waiting at a signal to starting, avoiding cones, and returning to the starting point.</p><div aria-label=\"Tools\" class=\"tags\"><span>LiDAR</span><span>Path following</span><span>Vehicle control</span></div><details open=\"\"><summary>Project details</summary><dl><dt>Problem</dt><dd>The vehicle needed to follow the route through right-angle turns and adjust its avoidance direction to the cone layout.</dd><dt>Approach</dt><dd>Tuned control parameters on the physical vehicle for signal waiting and departure, path following, LiDAR-based cone avoidance, and return to the start.</dd><dt>Tools</dt><dd>LiDAR · Path following · Vehicle control</dd><dt>Results</dt><dd>Identified improvement areas for right-angle turns and left/right avoidance. [Official event name, date, and final results to be confirmed]</dd><dt>My role</dt><dd class=\"check\">[Role to be confirmed]</dd></dl></details></article>",
      "category": "projects"
    },
    "xray-dataset": {
      "title": "X-ray Inspection AI Dataset Validation",
      "meta": "DATA VALIDATION",
      "body": "<article class=\"card\"><div class=\"kind\">DATA VALIDATION</div><h3>X-ray Inspection AI Dataset Validation</h3><p>Compared manufacturing inspection images with object labels to verify bounding box placement.</p><div aria-label=\"Tools\" class=\"tags\"><span>X-ray</span><span>XML</span><span>YOLO</span></div><details open=\"\"><summary>Project details</summary><dl><dt>Problem</dt><dd>Each inspection image needed matching labels and accurate object locations.</dd><dt>Approach</dt><dd>Matched images with XML and YOLO labels and visualized the bounding boxes for inspection.</dd><dt>Tools</dt><dd>X-ray · XML · YOLO</dd><dt>Results</dt><dd>Recorded 500 labels and 1,147 bounding boxes, with zero errors found in the review. [Validation scope to be confirmed]</dd><dt>My role</dt><dd class=\"check\">[Role to be confirmed]</dd></dl></details></article>",
      "category": "projects"
    },
    "carpick": {
      "title": "CarPick",
      "meta": "Sep 2025–Sep 2026 · Korea University Field Robotics Lab",
      "body": "<article class=\"card\"><div class=\"kind\">DAMAGE ASSESSMENT</div><h3>CarPick</h3><p class=\"meta\">Sep 2025–Sep 2026 · Korea University Field Robotics Lab</p><p>Combined damage images with estimate data to predict repair costs in a mobile web app.</p><details open=\"\"><summary>Project details</summary><dl><dt>Problem</dt><dd>Segment damaged parts and damage types, then convert visual severity into a repair estimate.</dd><dt>Approach</dt><dd>Preprocessed about 630,000 AI Hub accident images and 120,000 repair estimates. Used damage area ratios, box counts, and part data as regression inputs.</dd><dt>Tools</dt><dd>U-Net · U-Net++ · Detectron2 · Mask R-CNN · Random Forest · CatBoost · Gradio</dd><dt>Results</dt><dd>The capstone achieved Mask R-CNN mIoU of 0.437 and Random Forest RMSE of KRW 50,840 with R² 0.805. The AIT study achieved damage-part mIoU of 0.5790 and mean Dice of 0.6750. On the CatBoost test set, MAE was KRW 18,439 and R² was 0.7233. The Gradio demo returned estimates in under 20 seconds.</dd><dt>My role</dt><dd>Led research planning, preprocessing, pipeline design, modeling, and paper writing.</dd></dl></details></article>",
      "category": "projects"
    },
    "road-hazards": {
      "title": "Road Hazard Detection for Mobile Robots",
      "meta": "Mar–Jun 2025 · Korea University Field Robotics Lab",
      "body": "<article class=\"card\"><div class=\"kind\">ROBOT PERCEPTION</div><h3>Road Hazard Detection for Mobile Robots</h3><p class=\"meta\">Mar–Jun 2025 · Korea University Field Robotics Lab</p><p>Detected outdoor road features such as damaged paving, tactile paving, and manholes.</p><details open=\"\"><summary>Project details</summary><dl><dt>Problem</dt><dd>Identify the location and boundaries of road features that affect outdoor robot navigation.</dd><dt>Approach</dt><dd>Trained an object detector on AI Hub and Roboflow images and used SAM masks to refine bounding boxes.</dd><dt>Tools</dt><dd>YOLOv8n · SAM ViT-B · LabelImg · Docker · OpenCV</dd><dt>Results</dt><dd>Manhole detection reached 0.913 precision and 0.870 mAP@0.5. Mask refinement achieved about 0.73 IoU. Built webcam inference and semi-automated annotation workflows.</dd><dt>My role</dt><dd>Contributed to road data preprocessing, detector training, and post-processing as an undergraduate researcher.</dd></dl></details></article>",
      "category": "projects"
    },
    "lh-testbed": {
      "title": "LH Unmanned Transport Testbed",
      "meta": "Jan–Sep 2025 · Korea Land and Housing Corporation (LH)",
      "body": "<article class=\"card\"><div class=\"kind\">FIELD TEST</div><h3>LH Unmanned Transport Testbed</h3><p class=\"meta\">Jan–Sep 2025 · Korea Land and Housing Corporation (LH)</p><p>Reviewed safety standards for service robots in residential complexes.</p><details open=\"\"><summary>Project details</summary><dl><dt>Problem</dt><dd>Identify building and road traffic requirements applicable to residential robot trials.</dd><dt>Approach</dt><dd>Reviewed safety standards for operating service robots in residential complexes.</dd><dt>Tools</dt><dd>Domestic regulatory research · Field trial safety analysis</dd><dt>Results</dt><dd>Supported the legal and technical review of building and road traffic safety requirements.</dd><dt>My role</dt><dd>Undergraduate research assistant, Korea University Sejong Campus Field Robotics Lab.</dd></dl></details></article>",
      "category": "projects"
    },
    "street-sweeper": {
      "title": "National Cluster 2.0 · Autonomous Electric Street Sweeper Trial",
      "meta": "Jan–Nov 2025 · Sky AutoNet and RETECH",
      "body": "<article class=\"card\"><div class=\"kind\">FIELD TEST</div><h3>National Cluster 2.0 · Autonomous Electric Street Sweeper Trial</h3><p class=\"meta\">Jan–Nov 2025 · Sky AutoNet and RETECH</p><p>Investigated campus routes for an electric street sweeper and risks to pedestrians.</p><details open=\"\"><summary>Project details</summary><dl><dt>Problem</dt><dd>Identify potential pedestrian collision risks along the sweeper route.</dd><dt>Approach</dt><dd>Reviewed campus routes for an electric street sweeper and investigated pedestrian safety risks.</dd><dt>Tools</dt><dd>Field route planning · Hazard mapping</dd><dt>Results</dt><dd>Planned a driving route and produced a report mapping safety hazards.</dd><dt>My role</dt><dd>Undergraduate research assistant, Korea University Sejong Campus Field Robotics Lab.</dd></dl></details></article>",
      "category": "projects"
    },
    "ait-2026": {
      "title": "An AI-based Framework for Vehicle Damage Segmentation and Automated Repair Cost Estimation",
      "meta": "January 12–15, 2026 · Da Nang, Vietnam · First-author oral presentation · Presentation certificate A26-063",
      "body": "<article class=\"row paper\">\n<div class=\"kind\">AIT2026 · Best Paper Award</div>\n<h3 lang=\"en\">An AI-based Framework for Vehicle Damage Segmentation and Automated Repair Cost Estimation</h3>\n<p class=\"paper-authors\" lang=\"en\"><strong>Junsu Ahn</strong>, Juhee Bok, Young-Eun Song, Jinwon Yoon</p>\n<div>International Conference on Advanced Innovation Technology 2026 (AIT2026)</div>\n<div>January 12–15, 2026 · Da Nang, Vietnam · First-author oral presentation · Presentation certificate A26-063</div>\n</article>",
      "category": "research"
    },
    "apte-2026": {
      "title": "A Deep Learning-Driven Framework for Vehicle Damage Segmentation and Repair Cost Prediction",
      "meta": "July 8–10, 2026 · Jeju, South Korea · First author",
      "body": "<article class=\"row paper\">\n<div class=\"kind\">APTE 2026 · Conference paper</div>\n<h3 lang=\"en\">A Deep Learning-Driven Framework for Vehicle Damage Segmentation and Repair Cost Prediction</h3>\n<p class=\"paper-authors\" lang=\"en\"><strong>Junsu Ahn</strong>, Juhee Bok, Young-Eun Song, Jinwon Yoon</p>\n<div>The 15th Asia-Pacific Conference on Transportation and the Environment (APTE 2026)</div>\n<div>July 8–10, 2026 · Jeju, South Korea · First author</div>\n<p class=\"paper-summary\">Separate models segmented 32 damage-part classes and four damage-type classes. The abstract reports Random Forest performance of KRW 52,482 RMSE, KRW 11,607 MAE, and R² 0.75.</p>\n<p><a href=\"https://sites.google.com/view/kus-mint/publications/conferences\">Laboratory conference publications</a></p></article>",
      "category": "research"
    },
    "technical-journal": {
      "title": "AI-Based Vehicle Damage Assessment Using Instance Segmentation and Machine Learning for Repair Cost Estimation",
      "meta": "First author · Corresponding author Jinwon Yoon · Minor revision completed (per CV) · Final publication unconfirmed",
      "body": "<article class=\"row paper\">\n<div class=\"kind\">Journal submission</div>\n<h3 lang=\"en\">AI-Based Vehicle Damage Assessment Using Instance Segmentation and Machine Learning for Repair Cost Estimation</h3>\n<p class=\"paper-authors\" lang=\"en\"><strong>Junsu Ahn</strong>, Juhee Bok, Young-Eun Song, Jinwon Yoon</p>\n<div>Technical Journal · Tehnički glasnik (<a href=\"https://hrcak.srce.hr/en/tehnickiglasnik\">Scopus-indexed journal</a>)</div>\n<div>First author · Corresponding author Jinwon Yoon · Minor revision completed (per CV) · Final publication unconfirmed</div>\n<p class=\"paper-summary\">The manuscript abstract reports damage-part segmentation mIoU of 0.5790 and Dice of 0.6750. CatBoost repair cost prediction achieved KRW 18,439 MAE and R² 0.7233.</p>\n</article>",
      "category": "research"
    },
    "ksae-2026": {
      "title": "Design and Performance Analysis of a Dual Instance Segmentation Framework for Precise Segmentation of Vehicle Exterior Damage Parts and Damage Types",
      "meta": "May 20–23, 2026 · International Convention Center Jeju (ICC Jeju) · First author · Proceedings pp. 1970–1979",
      "body": "<article class=\"row paper\">\n<div class=\"kind\">KSAE 2026 · Spring Conference paper</div>\n<h3 lang=\"en\">Design and Performance Analysis of a Dual Instance Segmentation Framework for Precise Segmentation of Vehicle Exterior Damage Parts and Damage Types</h3>\n<p class=\"paper-authors\" lang=\"en\"><strong>Junsu Ahn</strong>, Juhee Bok</p>\n<div>2026 KSAE Spring Conference · Convergence Software and AI</div>\n<div>May 20–23, 2026 · International Convention Center Jeju (ICC Jeju) · First author · Proceedings pp. 1970–1979</div>\n<p class=\"paper-summary\">Trained separate models for damage parts and types using 632,694 AI Hub images. At 30,000 iterations, switching from ResNet-50 to ResNeXt-101 increased mask AP from 3.63 to 4.20 for damage types and from 20.50 to 22.06 for damage parts.</p>\n<p><a href=\"https://ksae.org/journal_list/search_index.php?keyfield=&amp;keyword=&amp;kwon_title=JUVDJUI2JTk4JUVBJUIzJTg0JUVEJTk1JTk5JUVDJTg4JUEwJUVCJThDJTgwJUVEJTlBJThD&amp;mode=view&amp;page=85&amp;page_mode=all&amp;sid=59228\">Official KSAE proceedings entry · pp. 1970–1979</a></p></article>",
      "category": "research"
    },
    "kics-vision-lidar": {
      "title": "ROS 2-based Autonomous Navigation System Integrating Vision-LiDAR Fusion and Event-driven Path Planning",
      "meta": "June 18, 2026 · Haevichi Hotel & Resort Jeju · First author · Poster 24F-P-16",
      "body": "<article class=\"row paper\">\n<div class=\"kind\">KICS 2026 · Summer Conference paper</div>\n<h3 lang=\"en\">ROS 2-based Autonomous Navigation System Integrating Vision-LiDAR Fusion and Event-driven Path Planning</h3>\n<p class=\"paper-authors\" lang=\"en\"><strong>Junsu Ahn</strong>, Juhee Bok</p>\n<div>2026 KICS Summer Conference</div>\n<div>June 18, 2026 · Haevichi Hotel &amp; Resort Jeju · First author · Poster <strong>24F-P-16</strong></div>\n<p class=\"paper-summary\">Integrated Cartographer SLAM, AMCL, Nav2 and OpenCV signal and QR recognition on WEGO LIMO. Validated signal waiting, a left turn, QR-based route branching, and final parking on the physical robot.</p>\n<p><a href=\"https://conf.kics.or.kr/2026s/downloadProgram?type=program#page=134\">Official KICS program · Poster 24F-P-16</a></p></article>",
      "category": "research"
    },
    "kics-active-suspension": {
      "title": "A Study on Driving Stability Improvement of Active Suspension AMR using Terrain Awareness and Variable Ride-Height Control",
      "meta": "June 19, 2026 · Haevichi Hotel & Resort Jeju · First author · Poster 36A-P-71",
      "body": "<article class=\"row paper\">\n<div class=\"kind\">KICS 2026 · Summer Conference paper</div>\n<h3 lang=\"en\">A Study on Driving Stability Improvement of Active Suspension AMR using Terrain Awareness and Variable Ride-Height Control</h3>\n<p class=\"paper-authors\" lang=\"en\"><strong>Junsu Ahn</strong>, Juhee Bok</p>\n<div>2026 KICS Summer Conference</div>\n<div>June 19, 2026 · Haevichi Hotel &amp; Resort Jeju · First author · Poster <strong>36A-P-71</strong></div>\n<p class=\"paper-summary\">Designed a LiDAR- and IMU-based variable ride-height structure and proposed a test plan and metrics for comparison with a fixed-height design in Isaac Sim.</p>\n<p><a href=\"https://conf.kics.or.kr/2026s/downloadProgram?type=program#page=140\">Official KICS program · Poster 36A-P-71</a></p></article>",
      "category": "research"
    },
    "induction-patent": {
      "title": "Multi-Surface Heating Induction Range",
      "meta": "Korean Patent No. 10-2390823 · Co-inventor Junsu Ahn · Assignee at registration: Hannam University Industry–Academic Cooperation Foundation",
      "body": "<article class=\"row\"><h3>Multi-Surface Heating Induction Range</h3>\n<p class=\"meta\">Korean Patent No. 10-2390823 · Co-inventor Junsu Ahn · Assignee at registration: Hannam University Industry–Academic Cooperation Foundation</p>\n<p>The range applies heat to the bottom and sides of a cooking vessel. The vessel pushes down spring-mounted heating balls and energizes the lower contact electrodes. A rotating electrode connects the stems of adjacent balls. The unpressed balls remain raised along the vessel’s edge and heat its sides.</p>\n<details open=\"\"><summary>Registration details and claims</summary><p>Application No. 10-2021-0005640 · Filed Jan 15, 2021 · Registered Apr 21, 2022 · Published Apr 25, 2022</p><p>Claim 1 covers spring-mounted heating balls and contact electrodes. Claim 2 covers the rotating electrode linking adjacent balls. Claim 3 specifies a 2 cm travel depth. Figure 7 shows a vessel pressing down the balls.</p><p><a href=\"https://patents.google.com/patent/KR102390823B1/ko\">View the Korean patent and drawings</a></p></details></article>",
      "category": "research"
    },
    "ait-best-paper": {
      "title": "AIT2026 International Conference",
      "meta": "Jan 12, 2026 · Best Paper Award · KIIS",
      "body": "<p class=\"meta\">Jan 12, 2026 · Best Paper Award · KIIS</p><p>Gave a first-author oral presentation on vehicle damage segmentation and repair cost prediction.</p>",
      "category": "awards"
    },
    "mobility-paper": {
      "title": "Mobility Science and Engineering Conference",
      "meta": "Nov 28, 2025 · Honorable Mention for Paper · Korea University Sejong SW-Centered University Program",
      "body": "<p class=\"meta\">Nov 28, 2025 · Honorable Mention for Paper · Korea University Sejong SW-Centered University Program</p><p>Refined the CarPick pipeline and submitted and presented a paper at the departmental conference.</p>",
      "category": "awards"
    },
    "capstone": {
      "title": "Fall 2025 Industry-Linked Capstone Design Competition",
      "meta": "Nov 26, 2025 · Top Prize · Korea University Sejong SW-Centered University Program",
      "body": "<p class=\"meta\">Nov 26, 2025 · Top Prize · Korea University Sejong SW-Centered University Program</p><p>Recognized for CarPick’s damage segmentation, repair estimation pipeline, and mobile web demo.</p>",
      "category": "awards"
    },
    "dsc-ai": {
      "title": "DSC Shared University Generative AI Analysis Competition",
      "meta": "Top Prize · Team 8bit · DSC Shared University · Certificate dated Jan 24, 2025",
      "body": "<p class=\"meta\">Top Prize · Team 8bit · DSC Shared University · Certificate dated Jan 24, 2025</p><p>Analyzed accessible transport demand in Daejeon using Python and Power BI. The analysis found 28.63% of the population with disabilities in Seo-gu and estimated a need for about 714 more accessible taxis. Proposed depot locations and low-floor bus routes.</p>",
      "category": "awards"
    },
    "mobility-big-data": {
      "title": "2024 Mobility Big Data Competition",
      "meta": "Jan 13, 2025 · Excellence Award · Sejong SW-Centered University Program",
      "body": "<p class=\"meta\">Jan 13, 2025 · Excellence Award · Sejong SW-Centered University Program</p><p>Identified 15 demand hubs from Sejong bus ridership and stop GPS data, designed a circular subway route with OpenStreetMap and TSP, and visualized it with Folium.</p>",
      "category": "awards"
    },
    "expert-lectures": {
      "title": "Outstanding Participant in the Expert Lecture Program",
      "meta": "Jan 3, 2025 · Top Prize · Sejong SW-Centered University Program",
      "body": "<p class=\"meta\">Jan 3, 2025 · Top Prize · Sejong SW-Centered University Program</p><p>Evaluated mobility and software lectures against the degree curriculum and proposed program improvements in a report.</p>",
      "category": "awards"
    },
    "mobility-driving": {
      "title": "2024 Future Mobility Autonomous Driving Competition Lite",
      "meta": "Dec 6, 2024 · Second Place (최우수상) · Team 123",
      "body": "<p class=\"meta\">Dec 6, 2024 · Second Place (최우수상) · Team 123</p><p>Competed as a member of Team 123, which placed second.</p><p>Mapped the course with 2D LiDAR on WEGO LIMO and selected YAML waypoints using signal and QR detection. Completed the run through final parking.</p><p><a href=\"https://gup.korea.ac.kr/bbs/am/610/254139/artclView.do\">Official department results (Dec 11, 2024, in Korean)</a></p>",
      "category": "awards"
    },
    "mobility-hub": {
      "title": "2024 Future Mobility Hub Ideas Competition",
      "meta": "Sep 26, 2024 · Excellence Award · Mobility ICT Autonomous Driving Systems Program",
      "body": "<p class=\"meta\">Sep 26, 2024 · Excellence Award · Mobility ICT Autonomous Driving Systems Program</p><p>Proposed ResQ, a public facility response robot integrating AED delivery, CPR video guidance, thermal and smoke detection, and evacuation guidance with LiDAR SLAM and fleet monitoring.</p>",
      "category": "awards"
    },
    "abc-excellence": {
      "title": "Outstanding Participant, ABC Bootcamp",
      "meta": "Aug 29, 2024 · Outstanding Completion · EuclidSoft, Ministry of Employment and Labor, and Korea Chamber of Commerce and Industry",
      "body": "<p class=\"meta\">Aug 29, 2024 · Outstanding Completion · EuclidSoft, Ministry of Employment and Labor, and Korea Chamber of Commerce and Industry</p><p>Recognized in the fourth Data Explorer cohort for projects in data cleaning, visualization, prediction, and classification.</p>",
      "category": "awards"
    },
    "mobility-research": {
      "title": "Future Mobility Research Ideas Competition",
      "meta": "May 21, 2024 · Top Prize · Mobility ICT Autonomous Driving Systems Program",
      "body": "<p class=\"meta\">May 21, 2024 · Top Prize · Mobility ICT Autonomous Driving Systems Program</p><p>Proposed an autonomous driving retrofit with removable sensors. Designed RTK-GNSS and INS steering, driver monitoring, blind spot detection, incident warnings, and OTA updates.</p>",
      "category": "awards"
    },
    "hannam-review": {
      "title": "Hannam Specialization Program Review Team",
      "meta": "Feb 6, 2024 · Top Prize · Hannam University",
      "body": "<p class=\"meta\">Feb 6, 2024 · Top Prize · Hannam University</p><p>Reviewed software education and lab facilities and designed an eight-week cross-disciplinary ideas competition from team formation to pitching. Proposed a KRW 7.42 million budget and promotion plan.</p>",
      "category": "awards"
    },
    "daejeon-startup": {
      "title": "2023 Daejeon Community Problem-Solving Startup Ideas Competition",
      "meta": "Nov 21, 2023 · Excellence Award · Daejeon Regional University–Industry Council",
      "body": "<p class=\"meta\">Nov 21, 2023 · Excellence Award · Daejeon Regional University–Industry Council</p><p>Proposed Cozy Link, which connects smartphone GPS and traffic signals to extend pedestrian crossing time based on older pedestrians’ walking speeds.</p>",
      "category": "awards"
    },
    "onestop-award": {
      "title": "One-Stop Hannam Career Navigation Roadmap Competition",
      "meta": "Oct 26, 2023 · Excellence Award · Hannam University",
      "body": "<p class=\"meta\">Oct 26, 2023 · Excellence Award · Hannam University</p><p>Used interviews and SWOT analysis to identify technology, business, and UX skills for AI product management and develop a four-year undergraduate plan.</p>",
      "category": "awards"
    },
    "convergence-essay": {
      "title": "Interdisciplinary Education Essay Competition",
      "meta": "[Official award name and date to be confirmed]",
      "body": "<p class=\"meta\">[Official award name and date to be confirmed]</p><p>Recognized in the interdisciplinary education essay competition.</p>",
      "category": "awards"
    },
    "activity-group-1-1": {
      "title": "Undergraduate Researcher, Field Robotics Lab",
      "meta": "Korea University · Oct 2024–Feb 2026",
      "body": "<article class=\"row\"><h3>Undergraduate Researcher, Field Robotics Lab</h3><p class=\"meta\">Korea University · Oct 2024–Feb 2026</p><p>Supported the LH testbed and autonomous electric street sweeper trials and contributed to vehicle damage research and AIT2026. See Projects for road hazard detection and CarPick.</p></article>",
      "category": "activities"
    },
    "activity-group-1-2": {
      "title": "KAAMI Buddy, Fourth Cohort",
      "meta": "",
      "body": "<article class=\"row\"><h3>KAAMI Buddy, Fourth Cohort</h3><p>Work Buddy · Participated in company visits, autonomous bus reporting, and association social media production. <a href=\"about-en.html#kaami-intern\">See the Infrastructure Support Team internship</a></p></article>",
      "category": "activities"
    },
    "activity-group-1-3": {
      "title": "Teaching Assistant, Mobility Science and Engineering",
      "meta": "Korea University · Mar–Dec 2025",
      "body": "<article class=\"row\"><h3>Teaching Assistant, Mobility Science and Engineering</h3><p class=\"meta\">Korea University · Mar–Dec 2025</p><p>Helped troubleshoot sensors and controls in Autonomous Driving Fundamentals PBL (Mar–Jun). Supported assembly, motor drivers, and ROS control in Robot Design and Navigation PBL (Sep–Dec). Built practical test tracks, graded work, and gave feedback in both courses.</p></article>",
      "category": "activities"
    },
    "activity-group-1-4": {
      "title": "ABC Bootcamp, Fourth Data Explorer Cohort",
      "meta": "EuclidSoft · Jul–Aug 2024 · Participant",
      "body": "<article class=\"row\"><h3>ABC Bootcamp, Fourth Data Explorer Cohort</h3><p class=\"meta\">EuclidSoft · Jul–Aug 2024 · Participant</p><p>Studied preprocessing, EDA, confusion matrices, and F1 scores. In a training project, classified dataset labels associated with ASD from 2,940 facial images of children. A CNN using augmentation, four convolutional blocks, and dropout reached 81.67% test accuracy.</p></article>",
      "category": "activities"
    },
    "activity-group-1-5": {
      "title": "Official Supporter, ABC Bootcamp Fourth Cohort",
      "meta": "EuclidSoft · Jul–Aug 2024",
      "body": "<article class=\"row\"><h3>Official Supporter, ABC Bootcamp Fourth Cohort</h3><p class=\"meta\">EuclidSoft · Jul–Aug 2024</p><p>Covered classes and participant interviews on the official blog and reported on nine teams’ AI and big data projects at the final showcase.</p></article>",
      "category": "activities"
    },
    "activity-group-1-6": {
      "title": "Hannam Specialization Program Review Team, First Cohort",
      "meta": "Hannam University Smart Software Talent Development Program · Nov 2023–Jan 2024",
      "body": "<article class=\"row\"><h3>Hannam Specialization Program Review Team, First Cohort</h3><p class=\"meta\">Hannam University Smart Software Talent Development Program · Nov 2023–Jan 2024</p><p>Reviewed the Smart Convergence seminar series and the Soft Wave visit at COEX and submitted a report on Jan 14, 2024. Proposed an interdisciplinary competition with four-person teams, mentor matching, business model development, an eight-week schedule, and a KRW 7.42 million budget.</p></article>",
      "category": "activities"
    },
    "activity-group-1-7": {
      "title": "Singapore Startup Exchange",
      "meta": "Singapore · Jan 8–12, 2024",
      "body": "<article class=\"row\"><h3>Singapore Startup Exchange</h3><p class=\"meta\">Singapore · Jan 8–12, 2024</p><p>Selected for a university delegation after winning at the Daejeon startup ideas competition. Pitched in English at SMI and Singapore Management University (SMU) on pedestrian safety using existing emergency vehicle signal priority infrastructure. During the program, Hannam University’s LINC 3.0 team signed a cooperation agreement with Singapore’s SMI, Daejeon University, and Chungnam National University.</p><p><a href=\"https://www.civilreporter.co.kr/news/articleView.html?idxno=316635\">Read the news article about the Singapore exchange (Korean)</a></p></article>",
      "category": "activities"
    },
    "activity-group-1-8": {
      "title": "Python Programming II Teaching Assistant and Senior Mate",
      "meta": "Hannam University · Sep–Dec 2023",
      "body": "<article class=\"row\"><h3>Python Programming II Teaching Assistant and Senior Mate</h3><p class=\"meta\">Hannam University · Sep–Dec 2023</p><p>Prepared lab materials on variables, operators, and loops and reviewed section assignments in September. Wrote problems on classes and 20 midterm practice questions in October, reviewed an ATM programming assignment in November, and reviewed a pandas group project and wrote final exam solutions and grading criteria in December.</p></article>",
      "category": "activities"
    },
    "activity-group-1-9": {
      "title": "Python Programming II Mentor",
      "meta": "Hannam University · Sep–Dec 2023 · Nominated by faculty",
      "body": "<article class=\"row\"><h3>Python Programming II Mentor</h3><p class=\"meta\">Hannam University · Sep–Dec 2023 · Nominated by faculty</p><p>Prepared weekly materials and exercises for nine students without the prerequisite and led live coding and individual code reviews.</p></article>",
      "category": "activities"
    },
    "activity-group-1-10": {
      "title": "Planning Director, Hannam University AI Convergence Student Council",
      "meta": "2023.01–2023.12",
      "body": "<article class=\"row\"><h3>Planning Director, Hannam University AI Convergence Student Council</h3><p class=\"meta\">2023.01–2023.12</p><p>Planned retreats, interdepartmental sports events, festivals, and freshman orientation. Managed budgets, staffing, vendor coordination, safety plans, surveys, and handover.</p></article>",
      "category": "activities"
    },
    "activity-group-1-11": {
      "title": "Army Radio Equipment Maintenance",
      "meta": "Jan 2021–Jul 2022 · Completed service as a sergeant",
      "body": "<article class=\"row\"><h3>Army Radio Equipment Maintenance</h3><p class=\"meta\">Jan 2021–Jul 2022 · Completed service as a sergeant</p></article>",
      "category": "activities"
    },
    "activity-group-2-1": {
      "title": "Fundamentals of Deep Learning",
      "meta": "NVIDIA Deep Learning Institute · Instructor-led · Certificate issued Aug 9, 2024",
      "body": "<article class=\"row\"><h3>Fundamentals of Deep Learning</h3><p class=\"meta\">NVIDIA Deep Learning Institute · Instructor-led · Certificate issued Aug 9, 2024</p></article>",
      "category": "activities"
    },
    "activity-group-2-2": {
      "title": "Building Transformer-Based Natural Language Processing Applications",
      "meta": "NVIDIA Deep Learning Institute · Instructor-led · Certificate issued Aug 12, 2024",
      "body": "<article class=\"row\"><h3>Building Transformer-Based Natural Language Processing Applications</h3><p class=\"meta\">NVIDIA Deep Learning Institute · Instructor-led · Certificate issued Aug 12, 2024</p></article>",
      "category": "activities"
    },
    "activity-group-2-3": {
      "title": "DSAC M1 · Data Programming",
      "meta": "Korea Productivity Center · May 2024 · 30 hours",
      "body": "<article class=\"row\"><h3>DSAC M1 · Data Programming</h3><p>Completed the Spring 2024 DSAC M1 data analysis certification preparation course for understanding ChatGPT.</p><p class=\"meta\">Korea Productivity Center · May 2024 · 30 hours</p><p>Practiced collecting and cleaning structured data and running basic statistical analysis with pandas and NumPy.</p></article>",
      "category": "activities"
    },
    "activity-group-2-4": {
      "title": "DSAC M7 · Smart Energy AI Software Academy (SEAT-1)",
      "meta": "Korea Productivity Center · Jan 2024 · 30 hours",
      "body": "<article class=\"row\"><h3>DSAC M7 · Smart Energy AI Software Academy (SEAT-1)</h3><p class=\"meta\">Korea Productivity Center · Jan 2024 · 30 hours</p><p>Preprocessed energy consumption and generation time series and built a supervised forecasting model.</p></article>",
      "category": "activities"
    },
    "activity-group-2-5": {
      "title": "DSAC M7 · Smart Energy AI Software Academy (SEAT-2)",
      "meta": "Korea Productivity Center · Jan 2024 · 30 hours",
      "body": "<article class=\"row\"><h3>DSAC M7 · Smart Energy AI Software Academy (SEAT-2)</h3><p class=\"meta\">Korea Productivity Center · Jan 2024 · 30 hours</p><p>Built a neural regression pipeline and studied MAE, RMSE, R², and hyperparameter tuning.</p></article>",
      "category": "activities"
    },
    "activity-group-2-6": {
      "title": "Data-Driven Design",
      "meta": "EuclidSoft and Gongsaeng · Sep 2024 · 6 hours",
      "body": "<article class=\"row\"><h3>Data-Driven Design</h3><p class=\"meta\">EuclidSoft and Gongsaeng · Sep 2024 · 6 hours</p><p>Learned to define problems and design UX and services using user data and behavioral logs.</p></article>",
      "category": "activities"
    },
    "activity-group-2-7": {
      "title": "AWS Certified AI Practitioner (AIF) Preparation",
      "meta": "NextCloud · Nov 2025 · 6 hours",
      "body": "<article class=\"row\"><h3>AWS Certified AI Practitioner (AIF) Preparation</h3><p class=\"meta\">NextCloud · Nov 2025 · 6 hours</p><p>Studied AWS AI/ML, generative AI, responsible AI, and security, and completed practice exams.</p></article>",
      "category": "activities"
    },
    "courses-2025-2-1": {
      "title": "Online STEM Fundamentals · Basic Physics",
      "meta": "Academic, learning, and cultural programs",
      "body": "<p>Korea University Sejong Campus · Fall 2025 Extracurricular Programs</p><p>Online STEM Fundamentals · Basic Physics</p>",
      "category": "activities"
    },
    "courses-2025-2-2": {
      "title": "KUS Crimson Performing Arts Series",
      "meta": "Academic, learning, and cultural programs",
      "body": "<p>Korea University Sejong Campus · Fall 2025 Extracurricular Programs</p><p>KUS Crimson Performing Arts Series</p>",
      "category": "activities"
    },
    "courses-2025-2-3": {
      "title": "CTL Competition · Essay on an Excellent Course",
      "meta": "Academic, learning, and cultural programs",
      "body": "<p>Korea University Sejong Campus · Fall 2025 Extracurricular Programs</p><p>CTL Competition · Essay on an Excellent Course</p>",
      "category": "activities"
    },
    "courses-2025-2-4": {
      "title": "Interview PASS 1 · Employer interview trends in 2025",
      "meta": "Career and public-sector preparation",
      "body": "<p>Korea University Sejong Campus · Fall 2025 Extracurricular Programs</p><p>Interview PASS 1 · Employer interview trends in 2025</p>",
      "category": "activities"
    },
    "courses-2025-2-5": {
      "title": "Interview PASS 2 · Preparation by interview type and evaluation criteria",
      "meta": "Career and public-sector preparation",
      "body": "<p>Korea University Sejong Campus · Fall 2025 Extracurricular Programs</p><p>Interview PASS 2 · Preparation by interview type and evaluation criteria</p>",
      "category": "activities"
    },
    "courses-2025-2-6": {
      "title": "Interview PASS 4 · Successful private-sector interviews for humanities, business, and STEM",
      "meta": "Career and public-sector preparation",
      "body": "<p>Korea University Sejong Campus · Fall 2025 Extracurricular Programs</p><p>Interview PASS 4 · Successful private-sector interviews for humanities, business, and STEM</p>",
      "category": "activities"
    },
    "courses-2025-2-7": {
      "title": "Interview PASS 5 · One-minute introduction and five core questions",
      "meta": "Career and public-sector preparation",
      "body": "<p>Korea University Sejong Campus · Fall 2025 Extracurricular Programs</p><p>Interview PASS 5 · One-minute introduction and five core questions</p>",
      "category": "activities"
    },
    "courses-2025-2-8": {
      "title": "Public enterprise preparation 5 · Job descriptions and organizing experience",
      "meta": "Career and public-sector preparation",
      "body": "<p>Korea University Sejong Campus · Fall 2025 Extracurricular Programs</p><p>Public enterprise preparation 5 · Job descriptions and organizing experience</p>",
      "category": "activities"
    },
    "courses-2025-2-9": {
      "title": "Youth Employment Policy Golden Bell Quiz, Round 2",
      "meta": "Career and public-sector preparation",
      "body": "<p>Korea University Sejong Campus · Fall 2025 Extracurricular Programs</p><p>Youth Employment Policy Golden Bell Quiz, Round 2</p>",
      "category": "activities"
    },
    "courses-2025-2-10": {
      "title": "Mobility Science and Engineering · Professional certification program",
      "meta": "Major Achievement Scholarship Programs",
      "body": "<p>Korea University Sejong Campus · Fall 2025 Extracurricular Programs</p><p>Mobility Science and Engineering · Professional certification program</p>",
      "category": "activities"
    },
    "courses-2025-2-11": {
      "title": "Mobility Science and Engineering · Research papers, patents, software, and academic journals program",
      "meta": "Major Achievement Scholarship Programs",
      "body": "<p>Korea University Sejong Campus · Fall 2025 Extracurricular Programs</p><p>Mobility Science and Engineering · Research papers, patents, software, and academic journals program</p>",
      "category": "activities"
    },
    "courses-2025-1-1": {
      "title": "Online STEM Fundamentals · Basic Chemistry",
      "meta": "Academic and teaching support",
      "body": "<p>Korea University Sejong Campus · Spring 2025 Extracurricular Programs</p><p>Online STEM Fundamentals · Basic Chemistry</p>",
      "category": "activities"
    },
    "courses-2025-1-2": {
      "title": "SEMO Class Teaching Assistant Development",
      "meta": "Academic and teaching support",
      "body": "<p>Korea University Sejong Campus · Spring 2025 Extracurricular Programs</p><p>SEMO Class Teaching Assistant Development</p>",
      "category": "activities"
    },
    "courses-2025-1-3": {
      "title": "1 · Report writing for science and engineering",
      "meta": "Study Skills Workshops",
      "body": "<p>Korea University Sejong Campus · Spring 2025 Extracurricular Programs</p><p>1 · Report writing for science and engineering</p>",
      "category": "activities"
    },
    "courses-2025-1-4": {
      "title": "2 · Report writing for humanities and social sciences",
      "meta": "Study Skills Workshops",
      "body": "<p>Korea University Sejong Campus · Spring 2025 Extracurricular Programs</p><p>2 · Report writing for humanities and social sciences</p>",
      "category": "activities"
    },
    "courses-2025-1-5": {
      "title": "3 · Managing academic stress",
      "meta": "Study Skills Workshops",
      "body": "<p>Korea University Sejong Campus · Spring 2025 Extracurricular Programs</p><p>3 · Managing academic stress</p>",
      "category": "activities"
    },
    "courses-2025-1-6": {
      "title": "4 · Improving concentration and memory",
      "meta": "Study Skills Workshops",
      "body": "<p>Korea University Sejong Campus · Spring 2025 Extracurricular Programs</p><p>4 · Improving concentration and memory</p>",
      "category": "activities"
    },
    "courses-2025-1-7": {
      "title": "5 · Exam preparation",
      "meta": "Study Skills Workshops",
      "body": "<p>Korea University Sejong Campus · Spring 2025 Extracurricular Programs</p><p>5 · Exam preparation</p>",
      "category": "activities"
    },
    "courses-2025-1-8": {
      "title": "6 · Award-winning extracurricular presentation case study",
      "meta": "Study Skills Workshops",
      "body": "<p>Korea University Sejong Campus · Spring 2025 Extracurricular Programs</p><p>6 · Award-winning extracurricular presentation case study</p>",
      "category": "activities"
    },
    "courses-2025-1-9": {
      "title": "University Job Plus Center · Sessions 4–6 completed",
      "meta": "International Employment Preparation",
      "body": "<p>Korea University Sejong Campus · Spring 2025 Extracurricular Programs</p><p>University Job Plus Center · Sessions 4–6 completed</p>",
      "category": "activities"
    },
    "courses-2025-1-10": {
      "title": "Student Welfare Office Future Talent Points Scholarship application program",
      "meta": "Scholarship Programs",
      "body": "<p>Korea University Sejong Campus · Spring 2025 Extracurricular Programs</p><p>Student Welfare Office Future Talent Points Scholarship application program</p>",
      "category": "activities"
    },
    "courses-2025-1-11": {
      "title": "Mobility Science and Engineering · Major Achievement Scholarship program for research papers, patents, software, or term projects",
      "meta": "Scholarship Programs",
      "body": "<p>Korea University Sejong Campus · Spring 2025 Extracurricular Programs</p><p>Mobility Science and Engineering · Major Achievement Scholarship program for research papers, patents, software, or term projects</p>",
      "category": "activities"
    },
    "courses-2025-1-12": {
      "title": "Mobility Science and Engineering · Professional Certification Achievement Scholarship program",
      "meta": "Scholarship Programs",
      "body": "<p>Korea University Sejong Campus · Spring 2025 Extracurricular Programs</p><p>Mobility Science and Engineering · Professional Certification Achievement Scholarship program</p>",
      "category": "activities"
    },
    "courses-2024-1-1": {
      "title": "Online STEM Fundamentals · Basic Engineering Mathematics",
      "meta": "Data Analysis and STEM",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>Online STEM Fundamentals · Basic Engineering Mathematics</p>",
      "category": "activities"
    },
    "courses-2024-1-2": {
      "title": "Online STEM Fundamentals · Basic Physics",
      "meta": "Data Analysis and STEM",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>Online STEM Fundamentals · Basic Physics</p>",
      "category": "activities"
    },
    "courses-2024-1-3": {
      "title": "IT Course Reflection Competition · DSAC M1",
      "meta": "Data Analysis and STEM",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>IT Course Reflection Competition · DSAC M1</p>",
      "category": "activities"
    },
    "courses-2024-1-4": {
      "title": "1 · Communication and conflict resolution using MBTI",
      "meta": "Study Skills Workshops",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>1 · Communication and conflict resolution using MBTI</p>",
      "category": "activities"
    },
    "courses-2024-1-5": {
      "title": "2 · Making the most of extracurricular activities",
      "meta": "Study Skills Workshops",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>2 · Making the most of extracurricular activities</p>",
      "category": "activities"
    },
    "courses-2024-1-6": {
      "title": "3 · Study strategies for FC courses",
      "meta": "Study Skills Workshops",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>3 · Study strategies for FC courses</p>",
      "category": "activities"
    },
    "courses-2024-1-7": {
      "title": "4 · Concentration and memory strategies",
      "meta": "Study Skills Workshops",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>4 · Concentration and memory strategies</p>",
      "category": "activities"
    },
    "courses-2024-1-8": {
      "title": "5 · Report writing for humanities, social sciences, and STEM",
      "meta": "Study Skills Workshops",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>5 · Report writing for humanities, social sciences, and STEM</p>",
      "category": "activities"
    },
    "courses-2024-1-9": {
      "title": "6 · Strategies to boost motivation",
      "meta": "Study Skills Workshops",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>6 · Strategies to boost motivation</p>",
      "category": "activities"
    },
    "courses-2024-1-10": {
      "title": "1 · Administrative work at Incheon International Airport Corporation",
      "meta": "Career Talks by Industry Professionals",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>1 · Administrative work at Incheon International Airport Corporation</p>",
      "category": "activities"
    },
    "courses-2024-1-11": {
      "title": "2 · Banking careers with NH NongHyup Bank",
      "meta": "Career Talks by Industry Professionals",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>2 · Banking careers with NH NongHyup Bank</p>",
      "category": "activities"
    },
    "courses-2024-1-12": {
      "title": "3 · Service planning, merchandising, and marketing at major retailers",
      "meta": "Career Talks by Industry Professionals",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>3 · Service planning, merchandising, and marketing at major retailers</p>",
      "category": "activities"
    },
    "courses-2024-1-13": {
      "title": "4 · Account executive work at HS Ad",
      "meta": "Career Talks by Industry Professionals",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>4 · Account executive work at HS Ad</p>",
      "category": "activities"
    },
    "courses-2024-1-14": {
      "title": "5 · A day in the life of a telecom data engineer",
      "meta": "Career Talks by Industry Professionals",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>5 · A day in the life of a telecom data engineer</p>",
      "category": "activities"
    },
    "courses-2024-1-15": {
      "title": "6 · Learning backend development with KakaoBank",
      "meta": "Career Talks by Industry Professionals",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>6 · Learning backend development with KakaoBank</p>",
      "category": "activities"
    },
    "courses-2024-1-16": {
      "title": "7 · The airline industry with Asiana cabin crew",
      "meta": "Career Talks by Industry Professionals",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>7 · The airline industry with Asiana cabin crew</p>",
      "category": "activities"
    },
    "courses-2024-1-17": {
      "title": "8 · Aseptic processing, QC, and QA at Korea Vaccine",
      "meta": "Career Talks by Industry Professionals",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>8 · Aseptic processing, QC, and QA at Korea Vaccine</p>",
      "category": "activities"
    },
    "courses-2024-1-18": {
      "title": "Job fair support · One-day class with professional mentoring",
      "meta": "Career and Recruitment Preparation",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>Job fair support · One-day class with professional mentoring</p>",
      "category": "activities"
    },
    "courses-2024-1-19": {
      "title": "University Job Plus Center International Employment Program · Sessions 1–6 completed",
      "meta": "Career and Recruitment Preparation",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>University Job Plus Center International Employment Program · Sessions 1–6 completed</p>",
      "category": "activities"
    },
    "courses-2024-1-20": {
      "title": "Gorgeous Challenge · Career planning roadmap",
      "meta": "Career and Recruitment Preparation",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>Gorgeous Challenge · Career planning roadmap</p>",
      "category": "activities"
    },
    "courses-2024-1-21": {
      "title": "Outreach · Online counseling program",
      "meta": "Career and Recruitment Preparation",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>Outreach · Online counseling program</p>",
      "category": "activities"
    },
    "courses-2024-1-22": {
      "title": "Application PASS 3 · Writing effective job applications",
      "meta": "Career and Recruitment Preparation",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>Application PASS 3 · Writing effective job applications</p>",
      "category": "activities"
    },
    "courses-2024-1-23": {
      "title": "Interview PASS · Public-sector interview strategy",
      "meta": "Career and Recruitment Preparation",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>Interview PASS · Public-sector interview strategy</p>",
      "category": "activities"
    },
    "courses-2024-1-24": {
      "title": "Interview PASS · Interview strategy for major companies",
      "meta": "Career and Recruitment Preparation",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>Interview PASS · Interview strategy for major companies</p>",
      "category": "activities"
    },
    "courses-2024-1-25": {
      "title": "Interview PASS · Answering questions using experience",
      "meta": "Career and Recruitment Preparation",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>Interview PASS · Answering questions using experience</p>",
      "category": "activities"
    },
    "courses-2024-1-26": {
      "title": "Public enterprise preparation · Public-sector interview strategies",
      "meta": "Career and Recruitment Preparation",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>Public enterprise preparation · Public-sector interview strategies</p>",
      "category": "activities"
    },
    "courses-2024-1-27": {
      "title": "Public enterprise preparation · Public-sector application writing",
      "meta": "Career and Recruitment Preparation",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>Public enterprise preparation · Public-sector application writing</p>",
      "category": "activities"
    },
    "courses-2024-1-28": {
      "title": "Public enterprise preparation · Public-sector job search strategies",
      "meta": "Career and Recruitment Preparation",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>Public enterprise preparation · Public-sector job search strategies</p>",
      "category": "activities"
    },
    "courses-2024-1-29": {
      "title": "Student Welfare Office Future Talent Points Scholarship application",
      "meta": "Scholarship Programs",
      "body": "<p>Korea University Sejong Campus · Spring 2024 Extracurricular Programs</p><p>Student Welfare Office Future Talent Points Scholarship application</p>",
      "category": "activities"
    },
    "university-courses-1": {
      "title": "KUS Debate Online 1 · Theory and preparation · Issued Feb 13, 2025",
      "meta": "Dates reflect certificates issued by the Sejong Center for Education Innovation.",
      "body": "<p>Korea University Sejong Campus · Summer 2024 Extracurricular Courses</p><p>KUS Debate Online 1 · Theory and preparation · Issued Feb 13, 2025</p>",
      "category": "activities"
    },
    "university-courses-2": {
      "title": "KUS Debate Online 2 · Debate practice · Issued Feb 13, 2025",
      "meta": "Dates reflect certificates issued by the Sejong Center for Education Innovation.",
      "body": "<p>Korea University Sejong Campus · Summer 2024 Extracurricular Courses</p><p>KUS Debate Online 2 · Debate practice · Issued Feb 13, 2025</p>",
      "category": "activities"
    },
    "university-courses-3": {
      "title": "Study Skills Workshop 1 · Finding your summer study style with MBTI · Issued Feb 14, 2025",
      "meta": "Dates reflect certificates issued by the Sejong Center for Education Innovation.",
      "body": "<p>Korea University Sejong Campus · Summer 2024 Extracurricular Courses</p><p>Study Skills Workshop 1 · Finding your summer study style with MBTI · Issued Feb 14, 2025</p>",
      "category": "activities"
    },
    "university-courses-4": {
      "title": "Online STEM Fundamentals · Basic Calculus · Issued Feb 13, 2025",
      "meta": "Dates reflect certificates issued by the Sejong Center for Education Innovation.",
      "body": "<p>Korea University Sejong Campus · Summer 2024 Extracurricular Courses</p><p>Online STEM Fundamentals · Basic Calculus · Issued Feb 13, 2025</p>",
      "category": "activities"
    },
    "courses-2024-2-1": {
      "title": "Online STEM Fundamentals · Basic Calculus",
      "meta": "Academic Programs and Company Visits",
      "body": "<p>Korea University Sejong Campus · Fall 2024 Extracurricular Programs</p><p>Online STEM Fundamentals · Basic Calculus</p>",
      "category": "activities"
    },
    "courses-2024-2-2": {
      "title": "Mobility Science and Engineering · Major Achievement Scholarship program for research papers, patents, software, or term projects",
      "meta": "Academic Programs and Company Visits",
      "body": "<p>Korea University Sejong Campus · Fall 2024 Extracurricular Programs</p><p>Mobility Science and Engineering · Major Achievement Scholarship program for research papers, patents, software, or term projects</p>",
      "category": "activities"
    },
    "courses-2024-2-3": {
      "title": "Visit to high-performing small and midsize companies in Sejong",
      "meta": "Academic Programs and Company Visits",
      "body": "<p>Korea University Sejong Campus · Fall 2024 Extracurricular Programs</p><p>Visit to high-performing small and midsize companies in Sejong</p>",
      "category": "activities"
    },
    "courses-2024-2-4": {
      "title": "1 · The airline industry with Jeju Air cabin crew",
      "meta": "Career Talks by Industry Professionals",
      "body": "<p>Korea University Sejong Campus · Fall 2024 Extracurricular Programs</p><p>1 · The airline industry with Jeju Air cabin crew</p>",
      "category": "activities"
    },
    "courses-2024-2-5": {
      "title": "2 · Account executive work at a full-service ad agency",
      "meta": "Career Talks by Industry Professionals",
      "body": "<p>Korea University Sejong Campus · Fall 2024 Extracurricular Programs</p><p>2 · Account executive work at a full-service ad agency</p>",
      "category": "activities"
    },
    "courses-2024-2-6": {
      "title": "3 · National Pension Service administrative roles and job preparation",
      "meta": "Career Talks by Industry Professionals",
      "body": "<p>Korea University Sejong Campus · Fall 2024 Extracurricular Programs</p><p>3 · National Pension Service administrative roles and job preparation</p>",
      "category": "activities"
    },
    "courses-2024-2-7": {
      "title": "4 · Service product merchandising at GS Retail",
      "meta": "Career Talks by Industry Professionals",
      "body": "<p>Korea University Sejong Campus · Fall 2024 Extracurricular Programs</p><p>4 · Service product merchandising at GS Retail</p>",
      "category": "activities"
    },
    "courses-2024-2-8": {
      "title": "7 · Department store merchandising, planning, and sales management",
      "meta": "Career Talks by Industry Professionals",
      "body": "<p>Korea University Sejong Campus · Fall 2024 Extracurricular Programs</p><p>7 · Department store merchandising, planning, and sales management</p>",
      "category": "activities"
    },
    "courses-2024-2-9": {
      "title": "8 · Backend development for beginners",
      "meta": "Career Talks by Industry Professionals",
      "body": "<p>Korea University Sejong Campus · Fall 2024 Extracurricular Programs</p><p>8 · Backend development for beginners</p>",
      "category": "activities"
    },
    "courses-2024-2-10": {
      "title": "Public enterprise preparation · NCS core competency assessment",
      "meta": "Public-Sector and Career Preparation",
      "body": "<p>Korea University Sejong Campus · Fall 2024 Extracurricular Programs</p><p>Public enterprise preparation · NCS core competency assessment</p>",
      "category": "activities"
    },
    "courses-2024-2-11": {
      "title": "Public enterprise preparation · Public-sector interview strategy",
      "meta": "Public-Sector and Career Preparation",
      "body": "<p>Korea University Sejong Campus · Fall 2024 Extracurricular Programs</p><p>Public enterprise preparation · Public-sector interview strategy</p>",
      "category": "activities"
    },
    "courses-2024-2-12": {
      "title": "Public enterprise preparation · Public-sector application writing",
      "meta": "Public-Sector and Career Preparation",
      "body": "<p>Korea University Sejong Campus · Fall 2024 Extracurricular Programs</p><p>Public enterprise preparation · Public-sector application writing</p>",
      "category": "activities"
    },
    "courses-2024-2-13": {
      "title": "Interview PASS · Practical interview strategies for large companies",
      "meta": "Public-Sector and Career Preparation",
      "body": "<p>Korea University Sejong Campus · Fall 2024 Extracurricular Programs</p><p>Interview PASS · Practical interview strategies for large companies</p>",
      "category": "activities"
    },
    "courses-2024-2-14": {
      "title": "Youth Employment Policy Golden Bell Quiz, Round 2",
      "meta": "Public-Sector and Career Preparation",
      "body": "<p>Korea University Sejong Campus · Fall 2024 Extracurricular Programs</p><p>Youth Employment Policy Golden Bell Quiz, Round 2</p>",
      "category": "activities"
    },
    "courses-2024-2-15": {
      "title": "Student Welfare Office Future Talent Points Scholarship application program",
      "meta": "Scholarship Programs",
      "body": "<p>Korea University Sejong Campus · Fall 2024 Extracurricular Programs</p><p>Student Welfare Office Future Talent Points Scholarship application program</p>",
      "category": "activities"
    },
    "hannam-courses-1": {
      "title": "Sep 18, 2023 · Personal career planning and roadmap workshop · Career Services",
      "meta": "Dates reflect attendance. Certificates issued Dec 14, 2023.",
      "body": "<p>Hannam University · 2023 Career, Employment, and Software Programs</p><p>Sep 18, 2023 · Personal career planning and roadmap workshop · Career Services</p>",
      "category": "activities"
    },
    "hannam-courses-2": {
      "title": "Sep 18–Oct 16, 2023 · One-Stop Hannam Career Navigation Roadmap Competition program completed. Recognized in the Oct 26 final · Career Services",
      "meta": "Dates reflect attendance. Certificates issued Dec 14, 2023.",
      "body": "<p>Hannam University · 2023 Career, Employment, and Software Programs</p><p>Sep 18–Oct 16, 2023 · One-Stop Hannam Career Navigation Roadmap Competition program completed. Recognized in the Oct 26 final · Career Services · <a href=\"awards-en.html#onestop-award\">View award</a></p>",
      "category": "activities"
    },
    "hannam-courses-3": {
      "title": "Sep 2023 · My Job, Tomorrow! Career Festival (advance registration) · Career Services",
      "meta": "Dates reflect attendance. Certificates issued Dec 14, 2023.",
      "body": "<p>Hannam University · 2023 Career, Employment, and Software Programs</p><p>Sep 2023 · My Job, Tomorrow! Career Festival (advance registration) · Career Services</p>",
      "category": "activities"
    },
    "hannam-courses-4": {
      "title": "Oct 25–26, 2023 · Daejeon and Chungcheong Job Festival · Career Services",
      "meta": "Dates reflect attendance. Certificates issued Dec 14, 2023.",
      "body": "<p>Hannam University · 2023 Career, Employment, and Software Programs</p><p>Oct 25–26, 2023 · Daejeon and Chungcheong Job Festival · Career Services</p>",
      "category": "activities"
    },
    "hannam-courses-5": {
      "title": "Nov 7, 2023 · Smart Software Convergence Seminar · Smart Software Talent Development Program, hosted by the College of Smart Convergence",
      "meta": "Dates reflect attendance. Certificates issued Dec 14, 2023.",
      "body": "<p>Hannam University · 2023 Career, Employment, and Software Programs</p><p>Nov 7, 2023 · Smart Software Convergence Seminar · Smart Software Talent Development Program, hosted by the College of Smart Convergence</p>",
      "category": "activities"
    },
    "skill-1": {
      "title": "Programming and Design",
      "meta": "Foundations and practical experience",
      "body": "<article class=\"row\"><h3>Programming and Design</h3><p class=\"meta\">Foundations and practical experience</p><p>Foundational knowledge of Python and SolidWorks. Beginner C/C++ (two years) and CATIA (one year). Used Python in projects, coursework, and mentoring for six years.</p></article>",
      "category": "skills"
    },
    "skill-2": {
      "title": "Robotics and AI Development",
      "meta": "Project experience",
      "body": "<article class=\"row\"><h3>Robotics and AI Development</h3><p class=\"meta\">Project experience</p><p>Two years each with ROS 2, PyTorch/Detectron2, and Ubuntu. Introductory Isaac Sim and beginner AWS (one year each). Over ten years with Excel, PowerPoint, and Word.</p></article>",
      "category": "skills"
    },
    "skill-3": {
      "title": "Languages",
      "meta": "English and Japanese",
      "body": "<article class=\"row\"><h3>Languages</h3><p class=\"meta\">English and Japanese</p><p>TOEIC Speaking IM3, 130/200 (Sep 3, 2026). Japanese: basic conversation and reading, beginner writing.</p></article>",
      "category": "skills"
    },
    "certificate-ai-pot": {
      "title": "AI-POT Level 1 (AI Prompt Proficiency)",
      "meta": "Korea Productivity Center · Dec 31, 2026",
      "body": "<ul><li>Qualification · AI-POT (AI Prompt Proficiency)</li><li>Level · 1</li><li>Issuer · Korea Productivity Center (KPC)</li><li>Earned Dec 31, 2026</li></ul>",
      "category": "certifications"
    },
    "certificate-1": {
      "title": "AWS Certified AI Practitioner",
      "meta": "Amazon Web Services · 2025.12",
      "body": "<ul><li>Issuer · Amazon Web Services</li><li>Issued Dec 3, 2025</li><li>Expires Dec 3, 2028</li></ul>",
      "category": "certifications"
    },
    "certificate-2": {
      "title": "Ultralight Aircraft Pilot (Class 1 Unmanned Multicopter)",
      "meta": "Korea Transportation Safety Authority · Feb 2025",
      "body": "<ul><li>Rating · Class 1 Unmanned Multicopter</li><li>Issuer · Korea Transportation Safety Authority, on behalf of the Ministry of Land, Infrastructure and Transport</li><li>Issued Feb 14, 2025</li></ul>",
      "category": "certifications"
    },
    "certificate-3": {
      "title": "ADsP Associate Data Analytics Professional",
      "meta": "Korea Data Agency · Sep 2024",
      "body": "<ul><li>Issuer · Korea Data Agency</li><li>Passed Sep 6, 2024</li><li>No expiration</li></ul>",
      "category": "certifications"
    },
    "certificate-4": {
      "title": "DSAC Level 3 (Programmer)",
      "meta": "Korea Productivity Center · Jun 2024",
      "body": "<ul><li>Qualification · DSAC Data Scientist</li><li>Level 3 (Programmer)</li><li>Issuer · Korea Productivity Center</li><li>Earned Jun 10, 2024</li></ul>",
      "category": "certifications"
    },
    "certificate-5": {
      "title": "Class 1 Ordinary Driver’s License",
      "meta": "Daejeon Metropolitan Police Agency · Sep 2020",
      "body": "<ul><li>Class 1 Ordinary Driver’s License · Daejeon Metropolitan Police Agency · Sep 2020</li></ul>",
      "category": "certifications"
    },
    "certificate-6": {
      "title": "Fundamentals of Deep Learning",
      "meta": "Issued Aug 9, 2024",
      "body": "<ul><li>Fundamentals of Deep Learning · Issued Aug 9, 2024 · <a href=\"https://learn.nvidia.com/certificates?id=5aS7EumiTbmx3v4xwE2s0A\">Verify certificate</a></li></ul>",
      "category": "certifications"
    },
    "certificate-7": {
      "title": "Building Transformer-Based Natural Language Processing Applications",
      "meta": "Issued Aug 12, 2024",
      "body": "<ul><li>Building Transformer-Based Natural Language Processing Applications · Issued Aug 12, 2024 · <a href=\"https://learn.nvidia.com/certificates?id=sC9zfEGERgeaZADG6H4T-w\">Verify certificate</a></li></ul>",
      "category": "certifications"
    }
  }
};
