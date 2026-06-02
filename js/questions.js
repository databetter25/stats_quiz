const QUESTIONS = [

  // ============================
  // CAT_A — 확률 (10문제)
  // ============================

  {
    id: "A-001",
    category: "CAT_A",
    difficulty: "easy",
    question: "주사위를 한 번 던질 때, 3의 배수 또는 짝수가 나올 확률은?",
    options: [
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$",
      "$\\frac{5}{6}$",
      "$\\frac{1}{3}$"
    ],
    answer_index: 1,
    explanation: "3의 배수는 {3, 6}, 짝수는 {2, 4, 6}이며 합집합은 {2, 3, 4, 6}으로 4가지이다. 덧셈법칙 $P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = \\frac{2}{6} + \\frac{3}{6} - \\frac{1}{6} = \\frac{4}{6} = \\frac{2}{3}$이다. 3의 배수와 짝수의 교집합인 6을 한 번만 세야 함에 주의한다."
  },

  {
    id: "A-002",
    category: "CAT_A",
    difficulty: "easy",
    question: "공정한 주사위 1개를 던질 때 눈의 수 $X$의 기댓값 $E[X]$는?",
    options: ["3", "3.5", "4", "2.5"],
    answer_index: 1,
    explanation: "기댓값은 $E[X] = \\sum_{i=1}^{6} x_i p_i$이다. 각 눈이 나올 확률이 $\\frac{1}{6}$로 동일하므로 $E[X] = \\frac{1+2+3+4+5+6}{6} = \\frac{21}{6} = 3.5$이다. 이 값은 실제로 나올 수 없는 수이지만 평균적인 결과를 나타낸다."
  },

  {
    id: "A-003",
    category: "CAT_A",
    difficulty: "easy",
    question: "두 사건 $A$와 $B$가 서로 독립이고 $P(A) = 0.4$, $P(B) = 0.3$일 때, $P(A \\cap B)$는?",
    options: ["0.12", "0.70", "0.10", "0.58"],
    answer_index: 0,
    explanation: "두 사건이 독립이면 $P(A \\cap B) = P(A) \\cdot P(B)$가 성립한다. 따라서 $P(A \\cap B) = 0.4 \\times 0.3 = 0.12$이다. 독립(independent)과 배반(mutually exclusive, $P(A \\cap B)=0$)은 서로 다른 개념임에 주의한다."
  },

  {
    id: "A-004",
    category: "CAT_A",
    difficulty: "medium",
    question: "$P(A) = 0.5$, $P(B|A) = 0.4$, $P(B|A^c) = 0.2$일 때 $P(B)$는?",
    options: ["0.20", "0.30", "0.40", "0.60"],
    answer_index: 1,
    explanation: "전확률 공식 $P(B) = P(B|A)P(A) + P(B|A^c)P(A^c)$를 적용한다. $P(A^c) = 1 - 0.5 = 0.5$이므로 $P(B) = 0.4 \\times 0.5 + 0.2 \\times 0.5 = 0.20 + 0.10 = 0.30$이다. 전확률 공식은 베이즈 정리의 분모 계산에도 사용된다."
  },

  {
    id: "A-005",
    category: "CAT_A",
    difficulty: "medium",
    question: "공장 A가 전체의 60%, 공장 B가 40%를 생산한다. A의 불량률은 5%, B의 불량률은 10%이다. 임의로 고른 제품이 불량품일 때, 공장 A에서 제조되었을 확률은?",
    options: [
      "$\\frac{3}{7}$",
      "$\\frac{4}{7}$",
      "$\\frac{3}{10}$",
      "$\\frac{1}{2}$"
    ],
    answer_index: 0,
    explanation: "베이즈 정리 $P(A|\\text{불량}) = \\frac{P(\\text{불량}|A)P(A)}{P(\\text{불량})}$를 적용한다. $P(\\text{불량}) = 0.05 \\times 0.6 + 0.10 \\times 0.4 = 0.03 + 0.04 = 0.07$이므로 $P(A|\\text{불량}) = \\frac{0.03}{0.07} = \\frac{3}{7} \\approx 0.43$이다. 낮은 불량률에도 생산 비중이 크면 불량품의 출처가 될 가능성이 높다."
  },

  {
    id: "A-006",
    category: "CAT_A",
    difficulty: "medium",
    question: "자유투 성공률이 0.8인 농구 선수가 5번 시도할 때, 정확히 4번 성공할 확률을 나타내는 식은? ($\\binom{5}{4}=5$)",
    options: [
      "$5 \\times 0.8^4 \\times 0.2^1$",
      "$5 \\times 0.8^1 \\times 0.2^4$",
      "$0.8^4 \\times 0.2^1$",
      "$5 \\times 0.8^5$"
    ],
    answer_index: 0,
    explanation: "이항분포 $B(n, p)$에서 확률질량함수는 $P(X=k) = \\binom{n}{k}p^k(1-p)^{n-k}$이다. $n=5$, $k=4$, $p=0.8$을 대입하면 $P(X=4) = \\binom{5}{4} \\times 0.8^4 \\times 0.2^1 = 5 \\times 0.8^4 \\times 0.2 \\approx 0.41$이다. 성공 횟수와 실패 횟수의 지수를 뒤바꾸면 오답이 된다."
  },

  {
    id: "A-007",
    category: "CAT_A",
    difficulty: "medium",
    question: "$X \\sim N(\\mu=100,\\, \\sigma^2=16)$일 때, $P(X > 104)$를 표준정규분포로 변환한 것은?",
    options: [
      "$P(Z > 1)$",
      "$P(Z > 4)$",
      "$P(Z > 0.25)$",
      "$P(Z > 16)$"
    ],
    answer_index: 0,
    explanation: "표준화 공식 $Z = \\frac{X - \\mu}{\\sigma}$에서 $\\sigma = \\sqrt{16} = 4$이다. 따라서 $Z = \\frac{104 - 100}{4} = 1$이므로 $P(X > 104) = P(Z > 1) \\approx 0.1587$이다. 분산 $\\sigma^2$가 아닌 표준편차 $\\sigma$로 나누어야 한다."
  },

  {
    id: "A-008",
    category: "CAT_A",
    difficulty: "medium",
    question: "어떤 교차로에서 1분간 평균 $\\lambda = 2$건의 사고가 발생한다. 포아송분포를 따를 때, 1분간 사고가 정확히 2건 발생할 확률은?",
    options: [
      "$e^{-2}$",
      "$2e^{-2}$",
      "$4e^{-2}$",
      "$\\frac{e^{-2}}{2}$"
    ],
    answer_index: 1,
    explanation: "포아송분포의 확률질량함수는 $P(X=k) = \\frac{e^{-\\lambda}\\lambda^k}{k!}$이다. $\\lambda=2$, $k=2$를 대입하면 $P(X=2) = \\frac{e^{-2} \\cdot 4}{2!} = \\frac{4e^{-2}}{2} = 2e^{-2} \\approx 0.271$이다. 포아송분포는 평균과 분산이 모두 $\\lambda$로 같다는 특징이 있다."
  },

  {
    id: "A-009",
    category: "CAT_A",
    difficulty: "hard",
    question: "$E[X] = 3$, $E[X^2] = 13$일 때, $Y = 2X + 1$의 분산 $\\text{Var}(Y)$는?",
    options: ["9", "16", "17", "36"],
    answer_index: 1,
    explanation: "먼저 $\\text{Var}(X) = E[X^2] - (E[X])^2 = 13 - 9 = 4$이다. 선형변환의 분산 공식 $\\text{Var}(aX + b) = a^2\\,\\text{Var}(X)$에 의해 $\\text{Var}(2X+1) = 2^2 \\times 4 = 16$이다. 상수 $b$는 위치만 이동시킬 뿐 분산에는 영향을 주지 않는다."
  },

  {
    id: "A-010",
    category: "CAT_A",
    difficulty: "hard",
    question: "$P(A) = 0.6$, $P(B) = 0.5$, $P(A \\cup B) = 0.8$일 때, 조건부 확률 $P(A|B)$는?",
    options: ["0.30", "0.60", "0.50", "0.375"],
    answer_index: 1,
    explanation: "덧셈법칙으로 $P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = 0.6 + 0.5 - 0.8 = 0.3$이다. 조건부 확률 공식 $P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.3}{0.5} = 0.6$이다. $P(A|B) = P(A)$이면 독립이지만, 이 문제에서 $P(A \\cap B) = 0.3 \\neq 0.6 \\times 0.5 = 0.30$... 우연히 같지만 일반적으로 $P(A|B) \\neq P(A)$임에 주의한다."
  },

  // ============================
  // CAT_B — 통계적 추론 (10문제)
  // ============================

  {
    id: "B-001",
    category: "CAT_B",
    difficulty: "easy",
    question: "모평균 $\\mu=50$, 모분산 $\\sigma^2=100$인 모집단에서 $n=25$인 표본을 추출할 때, 표본평균 $\\bar{X}$의 분산은?",
    options: ["4", "100", "25", "2"],
    answer_index: 0,
    explanation: "표본평균의 분산은 $\\text{Var}(\\bar{X}) = \\frac{\\sigma^2}{n}$이다. $\\sigma^2=100$, $n=25$이므로 $\\text{Var}(\\bar{X}) = \\frac{100}{25} = 4$이다. 표준오차(SE)는 $\\frac{\\sigma}{\\sqrt{n}} = \\frac{10}{5} = 2$이며, 이는 추정의 정밀도를 나타낸다."
  },

  {
    id: "B-002",
    category: "CAT_B",
    difficulty: "easy",
    question: "표본 크기 $n=100$, 표본평균 $\\bar{X}=50$, 모표준편차 $\\sigma=10$일 때 95% 신뢰구간의 폭(width)은? ($z_{0.025}=1.96$)",
    options: ["1.96", "3.92", "19.6", "0.98"],
    answer_index: 1,
    explanation: "95% 신뢰구간은 $\\bar{X} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$이다. 구간의 폭은 $2 \\times 1.96 \\times \\frac{10}{\\sqrt{100}} = 2 \\times 1.96 \\times 1 = 3.92$이다. 표본 크기를 4배 늘려야 폭이 절반으로 줄어드는 '제곱근 법칙'에 유의한다."
  },

  {
    id: "B-003",
    category: "CAT_B",
    difficulty: "easy",
    question: "$H_0: \\mu = 100$에 대해 유의수준 $\\alpha = 0.05$로 양측검정을 할 때, 기각역으로 옳은 것은? ($z_{0.025}=1.96$)",
    options: [
      "$|Z| > 1.96$",
      "$Z > 1.96$",
      "$Z < -1.96$",
      "$|Z| > 1.645$"
    ],
    answer_index: 0,
    explanation: "양측검정에서 기각역은 $|Z| > z_{\\alpha/2}$이다. $\\alpha = 0.05$이면 각 꼬리에 0.025씩 배분하므로 $z_{\\alpha/2} = z_{0.025} = 1.96$이다. $Z > 1.645$는 단측검정($\\alpha=0.05$)의 기각역이며, 양측검정과 혼동하지 않아야 한다."
  },

  {
    id: "B-004",
    category: "CAT_B",
    difficulty: "medium",
    question: "모표준편차 $\\sigma=10$인 모집단에서 $n=100$인 표본의 평균이 $\\bar{X}=103$이었다. $H_0: \\mu=100$에 대한 $z$ 검정통계량은?",
    options: ["0.3", "1.0", "3.0", "30.0"],
    answer_index: 2,
    explanation: "$z$ 검정통계량은 $z = \\frac{\\bar{X} - \\mu_0}{\\sigma / \\sqrt{n}}$이다. $z = \\frac{103-100}{10/\\sqrt{100}} = \\frac{3}{1} = 3$이다. $|z| = 3 > 1.96$이므로 유의수준 0.05에서 귀무가설을 기각한다. 표준오차를 $\\sigma$ 자체로 잘못 사용하면 $z=0.3$이 나오는 오류에 주의한다."
  },

  {
    id: "B-005",
    category: "CAT_B",
    difficulty: "medium",
    question: "표본 크기 $n=16$, 표본평균 $\\bar{X}=25$, 표본표준편차 $S=4$일 때 $H_0: \\mu=23$에 대한 $t$ 검정통계량은?",
    options: ["0.5", "1.0", "2.0", "8.0"],
    answer_index: 2,
    explanation: "모분산을 모를 때의 $t$ 검정통계량은 $t = \\frac{\\bar{X} - \\mu_0}{S/\\sqrt{n}}$이다. $t = \\frac{25-23}{4/\\sqrt{16}} = \\frac{2}{1} = 2$이며, 자유도 $df = n-1 = 15$인 $t$분포를 따른다. 분모에 모표준편차 $\\sigma$ 대신 표본표준편차 $S$를 사용함에 유의한다."
  },

  {
    id: "B-006",
    category: "CAT_B",
    difficulty: "medium",
    question: "1종 오류(Type I Error)에 대한 설명으로 옳은 것은?",
    options: [
      "귀무가설이 참인데 기각하는 오류",
      "귀무가설이 거짓인데 채택하는 오류",
      "표본 크기가 클 때 발생하는 오류",
      "p값이 클 때 발생하는 오류"
    ],
    answer_index: 0,
    explanation: "1종 오류는 귀무가설이 사실임에도 기각하는 오류이며, 그 확률은 유의수준 $\\alpha$로 통제된다. 2종 오류($\\beta$)는 귀무가설이 거짓임에도 채택하는 오류이다. 검정력은 $1 - \\beta$로 정의되며, $\\alpha$를 낮추면 $\\beta$가 증가하는 상충관계가 있다."
  },

  {
    id: "B-007",
    category: "CAT_B",
    difficulty: "medium",
    question: "가설검정 결과 $p$값이 0.03이고 유의수준이 $\\alpha = 0.05$일 때, 올바른 결론은?",
    options: [
      "귀무가설을 기각한다",
      "귀무가설을 채택한다",
      "대립가설을 기각한다",
      "추가 데이터 수집이 필요하다"
    ],
    answer_index: 0,
    explanation: "$p$값이 유의수준보다 작으면 귀무가설을 기각한다. $p = 0.03 < \\alpha = 0.05$이므로 귀무가설을 기각하고 대립가설을 채택한다. $p$값은 귀무가설이 참일 때 현재 통계량 이상으로 극단적인 값이 관측될 확률이며, 효과의 크기나 실질적 유의성과 혼동해서는 안 된다."
  },

  {
    id: "B-008",
    category: "CAT_B",
    difficulty: "medium",
    question: "표본 500명 중 200명이 제품 A를 선호할 때, 모비율 $p$의 95% 신뢰구간 추정식은? ($z_{0.025}=1.96$)",
    options: [
      "$0.4 \\pm 1.96\\sqrt{\\frac{0.4 \\times 0.6}{500}}$",
      "$0.4 \\pm 1.96\\sqrt{\\frac{0.4}{500}}$",
      "$0.4 \\pm 1.645\\sqrt{\\frac{0.4 \\times 0.6}{500}}$",
      "$0.4 \\pm 1.96\\sqrt{\\frac{0.4 \\times 0.6}{50}}$"
    ],
    answer_index: 0,
    explanation: "모비율의 95% 신뢰구간은 $\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$이다. $\\hat{p} = \\frac{200}{500} = 0.4$, $n=500$을 대입하면 $0.4 \\pm 1.96\\sqrt{\\frac{0.4 \\times 0.6}{500}}$이다. 표준오차에 $\\hat{p}(1-\\hat{p})$를 사용해야 하며 $\\hat{p}$만 사용하면 오답이다."
  },

  {
    id: "B-009",
    category: "CAT_B",
    difficulty: "hard",
    question: "$2 \\times 2$ 분할표에서 카이제곱 독립성 검정을 수행할 때, 검정통계량 $\\chi^2 = \\sum \\frac{(O-E)^2}{E}$의 자유도는?",
    options: ["1", "2", "3", "4"],
    answer_index: 0,
    explanation: "분할표의 자유도는 $df = (r-1)(c-1)$이다. $2 \\times 2$ 분할표에서 $df = (2-1)(2-1) = 1$이다. 한 셀의 기대빈도를 알면 나머지 셀은 주변합으로 결정되기 때문이다. 기대빈도가 5 미만인 셀이 있으면 피셔의 정확검정 사용을 고려해야 한다."
  },

  {
    id: "B-010",
    category: "CAT_B",
    difficulty: "hard",
    question: "다른 조건이 동일할 때 검정력(Power $= 1-\\beta$)을 높이는 방법으로 옳은 것은?",
    options: [
      "표본 크기 $n$을 늘린다",
      "유의수준 $\\alpha$를 낮춘다",
      "양측검정을 단측검정으로 바꾼다",
      "귀무가설을 더 보수적으로 설정한다"
    ],
    answer_index: 0,
    explanation: "검정력 $1-\\beta$는 귀무가설이 거짓일 때 올바르게 기각할 확률이다. $n$을 늘리면 표준오차 $\\frac{\\sigma}{\\sqrt{n}}$가 줄어 검정통계량이 커지고 검정력이 증가한다. 유의수준 $\\alpha$를 낮추면 기각역이 좁아져 오히려 검정력이 감소한다. 단측검정 전환은 방향이 일치하는 경우에만 검정력을 높인다."
  },

  // ============================
  // CAT_C — 회귀분석 (10문제)
  // ============================

  {
    id: "C-001",
    category: "CAT_C",
    difficulty: "easy",
    question: "단순선형회귀식 $\\hat{y} = 2 + 3x$에서 $x = 4$일 때의 예측값 $\\hat{y}$는?",
    options: ["9", "14", "12", "24"],
    answer_index: 1,
    explanation: "회귀식 $\\hat{y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 x$에 $x=4$를 대입하면 $\\hat{y} = 2 + 3 \\times 4 = 14$이다. $\\hat{\\beta}_0 = 2$는 절편(x=0일 때 예측값), $\\hat{\\beta}_1 = 3$은 기울기(x 1단위 증가 시 y의 평균 변화량)이다."
  },

  {
    id: "C-002",
    category: "CAT_C",
    difficulty: "easy",
    question: "회귀분석 결과 $SS_{res} = 40$, $SS_{tot} = 200$일 때 결정계수 $R^2$는?",
    options: ["0.20", "0.80", "5.00", "0.40"],
    answer_index: 1,
    explanation: "결정계수는 $R^2 = 1 - \\frac{SS_{res}}{SS_{tot}} = 1 - \\frac{40}{200} = 0.8$이다. $R^2 = 0.8$은 종속변수 변동의 80%를 회귀모형이 설명함을 의미한다. $SS_{reg} = SS_{tot} - SS_{res} = 160$이므로 $R^2 = \\frac{SS_{reg}}{SS_{tot}}$으로도 계산할 수 있다."
  },

  {
    id: "C-003",
    category: "CAT_C",
    difficulty: "easy",
    question: "실제 관측값 $y = 20$이고 회귀식의 예측값 $\\hat{y} = 17$일 때, 잔차(residual) $e$는?",
    options: ["-3", "3", "17", "37"],
    answer_index: 1,
    explanation: "잔차는 $e_i = y_i - \\hat{y}_i$로 정의된다. $e = 20 - 17 = 3$이다. 잔차가 양수이면 실제값이 예측값보다 큼을 의미한다. OLS에서는 잔차의 합 $\\sum e_i = 0$이 보장되므로, 잔차를 오차(error)와 혼동하지 않아야 한다."
  },

  {
    id: "C-004",
    category: "CAT_C",
    difficulty: "medium",
    question: "OLS 추정량이 선형 불편추정량 중 분산이 가장 작음(BLUE)을 보장하는 정리는?",
    options: [
      "가우스-마르코프 정리",
      "중심극한정리",
      "베이즈 정리",
      "체비쇼프 부등식"
    ],
    answer_index: 0,
    explanation: "가우스-마르코프 정리(Gauss-Markov Theorem)에 의하면, Gauss-Markov 가정(선형성, 외생성, 등분산성, 자기상관 없음)이 성립할 때 OLS 추정량은 BLUE(Best Linear Unbiased Estimator)이다. 정규성 가정 없이도 성립하며, 정규성을 추가 가정하면 OLS가 최대우도추정량과 일치한다."
  },

  {
    id: "C-005",
    category: "CAT_C",
    difficulty: "medium",
    question: "$\\hat{y} = 5 + 0.3x$에서 회귀계수 $\\hat{\\beta}_1 = 0.3$의 올바른 해석은?",
    options: [
      "$x$가 1 증가할 때 $y$의 평균이 0.3 증가한다",
      "$x = 0$일 때 $y$의 평균은 0.3이다",
      "$x$와 $y$의 상관계수는 0.3이다",
      "모형의 설명력은 30%이다"
    ],
    answer_index: 0,
    explanation: "회귀계수 $\\hat{\\beta}_1$은 독립변수 $x$가 1단위 증가할 때 종속변수 $y$의 평균 변화량이다. 절편 $\\hat{\\beta}_0 = 5$는 $x=0$일 때의 예측값이다. 회귀계수와 상관계수 $r$은 서로 다른 값이며, $R^2$는 $r^2$과 같다는 점도 주의해야 한다."
  },

  {
    id: "C-006",
    category: "CAT_C",
    difficulty: "medium",
    question: "다중회귀에서 일반 $R^2$ 대신 조정된 $R^2$(Adjusted $R^2$)를 사용하는 주된 이유는?",
    options: [
      "독립변수를 추가하면 $R^2$은 항상 증가하거나 유지되기 때문에",
      "조정된 $R^2$은 항상 일반 $R^2$보다 크기 때문에",
      "독립변수가 많을수록 잔차가 증가하기 때문에",
      "$p$값 보정이 필요하기 때문에"
    ],
    answer_index: 0,
    explanation: "일반 $R^2$은 불필요한 변수를 추가해도 감소하지 않아 모형 비교에 부적합하다. 조정된 $R^2 = 1 - \\frac{SS_{res}/(n-k-1)}{SS_{tot}/(n-1)}$은 변수 수 $k$에 대한 패널티를 부과하므로, 설명력 향상이 없는 변수 추가 시 감소한다. 조정된 $R^2$은 항상 일반 $R^2$보다 작거나 같다."
  },

  {
    id: "C-007",
    category: "CAT_C",
    difficulty: "medium",
    question: "다중회귀에서 다중공선성(multicollinearity)의 전형적인 증상은?",
    options: [
      "개별 $t$검정은 유의하지 않지만 $F$검정은 유의하다",
      "$R^2$이 낮고 $F$검정도 유의하지 않다",
      "잔차가 정규분포를 따르지 않는다",
      "잔차에 이분산성이 나타난다"
    ],
    answer_index: 0,
    explanation: "다중공선성은 독립변수 간 강한 선형관계가 있을 때 발생한다. 전형적 증상은 전체 모형의 $F$검정은 유의하지만 개별 회귀계수의 $t$검정은 유의하지 않은 '모순된 결과'이다. VIF(분산팽창인수) $> 10$이면 심각한 다중공선성을 의심하며, 대처법으로 변수 제거·능선회귀·주성분분석 등을 활용한다."
  },

  {
    id: "C-008",
    category: "CAT_C",
    difficulty: "medium",
    question: "회귀분석에서 잔차도(residual plot)를 검토하는 주요 목적은?",
    options: [
      "선형성·등분산성·독립성 가정의 위반 여부 확인",
      "$R^2$ 수치의 크기 확인",
      "독립변수 간 상관관계 파악",
      "이상값(outlier) 자동 제거"
    ],
    answer_index: 0,
    explanation: "잔차도($e_i$ vs $\\hat{y}_i$ 또는 $x_i$)로 회귀 가정의 위반을 진단한다. 잔차에 패턴이 있으면 선형성 위반, 깔때기 모양이면 이분산성, 파동 패턴이면 자기상관을 의심한다. 이상값은 수동 탐색이 필요하며 잔차도가 자동으로 제거해 주지는 않는다."
  },

  {
    id: "C-009",
    category: "CAT_C",
    difficulty: "hard",
    question: "단순선형회귀에서 기울기의 OLS 추정량 $\\hat{\\beta}_1$ 공식으로 옳은 것은?",
    options: [
      "$\\frac{\\sum(x_i - \\bar{x})(y_i - \\bar{y})}{\\sum(x_i - \\bar{x})^2}$",
      "$\\frac{\\sum(y_i - \\bar{y})^2}{\\sum(x_i - \\bar{x})(y_i - \\bar{y})}$",
      "$\\frac{\\sum x_i y_i}{\\sum x_i^2}$",
      "$\\frac{\\text{Cov}(X,Y)}{\\text{Var}(Y)}$"
    ],
    answer_index: 0,
    explanation: "OLS 기울기 추정량은 $\\hat{\\beta}_1 = \\frac{S_{xy}}{S_{xx}} = \\frac{\\sum(x_i-\\bar{x})(y_i-\\bar{y})}{\\sum(x_i-\\bar{x})^2}$이다. 이는 $x$와 $y$의 공분산을 $x$의 분산으로 나눈 값으로, $\\hat{\\beta}_1 = r \\cdot \\frac{s_y}{s_x}$로도 표현된다. 분모는 $\\text{Var}(Y)$가 아닌 $\\text{Var}(X)$임에 주의한다."
  },

  {
    id: "C-010",
    category: "CAT_C",
    difficulty: "hard",
    question: "단순선형회귀에서 $H_0: \\beta_1 = 0$을 검정하는 $t$ 통계량은?",
    options: [
      "$\\frac{\\hat{\\beta}_1}{SE(\\hat{\\beta}_1)}$",
      "$\\frac{\\hat{\\beta}_0}{SE(\\hat{\\beta}_1)}$",
      "$\\frac{\\hat{\\beta}_1^2}{MSE}$",
      "$\\frac{SS_{reg}}{SS_{res}}$"
    ],
    answer_index: 0,
    explanation: "회귀계수 유의성 검정에서 $t = \\frac{\\hat{\\beta}_1 - 0}{SE(\\hat{\\beta}_1)}$이며 자유도 $n-2$인 $t$분포를 따른다. $SE(\\hat{\\beta}_1) = \\sqrt{\\frac{MSE}{\\sum(x_i-\\bar{x})^2}}$이다. $H_0$을 기각하면 $x$가 $y$에 통계적으로 유의한 영향을 미친다고 결론 내린다. $\\frac{SS_{reg}}{SS_{res}}$는 $F$ 통계량의 변형이다."
  }

];

export default QUESTIONS;
