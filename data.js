const movies = [
    {
        title: "The Passion of the Christ", year: 2004, date: "2004-02-25",
        rating: 7.5, audiences: 0, poster: "https://image.tmdb.org/t/p/w342/hNnh0cwtv5iQ1ErTSZXMbo1Q2Rl.jpg", type: "mine", rank: null, overview: "골고다 언덕 위에서 예수 그리스도는 십자가에 못 박히게 되고 그 곳에서 마지막 유혹에 직면한다."
    },
    {
        title: "왕과 사는 남자", year: 2026, date: "2026-02-04",
        rating: 6.9, audiences: 9407753, poster: "https://image.tmdb.org/t/p/w342/kkJB3SeUJp7Y0IXXLkv5QZHJGkH.jpg", type: "boxoffice", rank: 1, overview: "계유정난이 조선을 뒤흔들고 어린 왕 이홍위는 왕위에서 쫓겨나 유배길에 오른다."
    },
    {
        title: "A.I. (Artificial Intelligence)", year: 2001, date: "2001-06-29",
        rating: 7.0, audiences: 0, poster: "https://image.tmdb.org/t/p/w342/v5URBLEZCtICf0DsnEztdrAs4dD.jpg", type: "mine", rank: null, overview: "어느 날 하비 박사는 로봇회사인 사이버트로닉스사에서 감정을 지닌 최초의 인공지능 로봇 데이비드를 탄생시킨다."
    },
    {
        title: "휴민트", year: 2026, date: "2026-02-11",
        rating: 7.4, audiences: 1874426, poster: "https://image.tmdb.org/t/p/w342/f7sCSLEPRfV2fWQ0RYOtHhnHXuG.jpg", type: "boxoffice", rank: 2, overview: "희생된 정보원이 남긴 단서를 좇아 블라디보스토크에 도착한 국정원 조 과장은 북한 식당 종업원 채선화에게 접근해 협조를 구한다."
    },
    {
        title: "Avengers: Infinity War", year: 2018, date: "2018-04-25",
        rating: 8.2, audiences: 0, poster: "https://image.tmdb.org/t/p/w342/kmP6viwzcEkZeoi1LaVcQemcvZh.jpg", type: "mine", rank: null, overview: "타노스는 닥터 스트레인지가 소유한 타임 스톤, 비전의 이마에 박혀 있는 마인드 스톤을 차지하기 위해 지구를 침략한다."
    },
    {
        title: "초속 5센티미터", year: 2025, date: "2025-10-10",
        rating: 7.9, audiences: 7129, poster: "https://image.tmdb.org/t/p/w342/yuHnj0FAxZGT2gAQDNMI16luf8Q.jpg", type: "boxoffice", rank: 3, overview: "1991년 봄, 초등학교에서 처음 만나 가까워진 타카키와 아카리는 이사를 가면서 멀어진 뒤에도 꾸준히 연락하며 마음을 나눈다."
    },
    {
        title: "Cinderella", year: 2015, date: "2015-03-06",
        rating: 6.8, audiences: 0, poster: "https://image.tmdb.org/t/p/w342/3yNm2SdzdcXYXv8D7cS9RV5H6DG.jpg", type: "mine", rank: null, overview: "어린 시절 어머니를 여의고, 새엄마와 그녀의 두 딸과 함께 살게 된 엘라는 무역상인 아버지마저 타지에서 돌아가시자 새엄마와 의붓 언니들은 엘라를 재투성이라는 뜻의 신데렐라라고 부르며 온갖 구박을 일삼는다."
    },
    {
        title: "28년 후: 뼈의 사원", year: 2026, date: "2026-01-14",
        rating: 7.1, audiences: 29175, poster: "https://image.tmdb.org/t/p/w342/ubgOSHAEhv1ds8BNHodhCcI13oH.jpg", type: "boxoffice", rank: 4, overview: "분노 바이러스가 퍼진 지 28년, 격리된 섬 홀리아일랜드를 떠나 본토에 남기로 한 소년 스파이크는 금발 가발과 트레이닝복 차림의 기이한 무리를 이끄는 지미 경의 손에 붙잡혀 그들의 일원이 된다."
    },
    {
        title: "Titanic", year: 1997, date: "1997-12-18",
        rating: 7.9, audiences: 0, poster: "https://image.tmdb.org/t/p/w342/132KjhVrWUqKFVfMAKKNkherytA.jpg", type: "mine", rank: null, overview: "우연한 기회로 티켓을 구해 타이타닉호에 올라탄 자유로운 영혼을 가진 화가 ‘잭’은 막강한 재력의 약혼자와 함께 1등실에 승선한 ‘로즈’에게 한눈에 반한다."
    },
    {
        title: "신의 악단", year: 2025, date: "2025-12-31",
        rating: 6.8, audiences: 1405190, poster: "https://image.tmdb.org/t/p/w342/oZr1zCBbxMf1Z2XerqOw4oPvvWE.jpg", type: "boxoffice", rank: 5, overview: "대북제재로 돈줄이 막힌 북한. 국제사회의 2억 달러 지원을 얻기 위한 마지막 방법은 단 하나! 보위부는 당의 명령을 받고, 북한 최초의 가짜 찬양단을 만드는 임무를 맡는다."
    }
]; 