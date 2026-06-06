import { Container, Row, Col, Accordion, Card, Badge } from "react-bootstrap";

export default function AboutPage() {
  return (
    <Container className="py-5">
      {/* 1. من نحن */}
      <div className="mb-5 text-center">
        <h2 className="fw-bold mb-3">من نحن</h2>
        <p className="lead text-muted mx-auto" style={{ maxWidth: "800px", lineHeight: "1.8" }}>
          ميدي بوك (MediBook) هي المنصة الرائدة للرعاية الصحية الإلكترونية لحجز الأطباء وتنظيم العيادات في المنطقة.
          نحن نقود تحول الرعاية الصحية لتصبح عالية الجودة وسهلة المنال. بمساعدة آلاف التقييمات، يمكن للمريض البحث والمقارنة والحجز مع أفضل الأطباء في الحال.
        </p>
      </div>

      {/* 2. فريق المنصة (السير الذاتية) */}
      <h3 className="fw-bold text-center mb-4">فريق ميدي بوك</h3>
      <Row className="g-4 mb-5 justify-content-center">
        <Col md={6}>
          <Card className="h-100 shadow-sm border-0 text-center p-4">
            <div className="mb-3">
              <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mx-auto shadow" style={{ width: "80px", height: "80px", fontSize: "2rem", fontWeight: "bold" }}>AM</div>
            </div>
            <h5 className="fw-bold text-primary">م. أنور محمد</h5>
            <p className="text-muted fw-bold mb-2">رئيس مجلس الإدارة والشريك المؤسس (Team Leader)</p>
            <p className="small text-muted" style={{ lineHeight: "1.6" }}>
              مهندس برمجيات متخصص في تطوير واجهات المستخدم (React.js) وتصميم معماريات النظم. خريج المعهد العالي للهندسة وتكنولوجيا المعلومات بكفر الشيخ.
              قاد أنور بناء منصة MediBook من مجرد فكرة إلى نظام متكامل (MERN Stack)، حيث أشرف على تصميم قاعدة البيانات، تطوير الـ APIs، دمج بوابات الدفع، وإدارة فرق العمل بمرونة واحترافية.
            </p>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="h-100 shadow-sm border-0 text-center p-4">
            <div className="mb-3">
              <div className="bg-danger text-white rounded-circle d-flex align-items-center justify-content-center mx-auto shadow" style={{ width: "80px", height: "80px", fontSize: "2rem", fontWeight: "bold" }}>NA</div>
            </div>
            <h5 className="fw-bold text-danger">م. نورهان عبد الرحمن</h5>
            <p className="text-muted fw-bold mb-2">الشريك المؤسس ومديرة المنتج (Full-Stack Developer)</p>
            <p className="small text-muted" style={{ lineHeight: "1.6" }}>
              مهندسة برمجيات خريجة كلية الهندسة بجامعة الأزهر. انضمت نورهان لقيادة تطوير وحدة المرضى، وساهمت بشكل محوري في تصميم وإطلاق ميزات البحث الذكي وتنظيم الحجوزات.
              تمتلك نورهان خبرة قوية في حل المشكلات التقنية وتطوير واجهات استخدام مبتكرة تضمن تجربة رعاية صحية سلسة وبدون عقبات.
            </p>
          </Card>
        </Col>
      </Row>

      {/* 3. الحياة في ميدي بوك */}
      <div className="bg-light p-5 rounded-4 mb-5">
        <h3 className="fw-bold text-center mb-4">الحياة في ميدي بوك</h3>
        <Row className="g-4">
          <Col md={6}>
            <p className="text-muted" style={{ lineHeight: "1.8" }}>
              أُنْشِئَتْ ميدي بوك علي يد فريق متجدد المنظور يبحث عن حلول للتحديات اليومية ليترك بصمته في مجال الرعاية الصحية.<br/><br/>
              <strong>قيمنا هي:</strong> القيادة، تحليل المعلومات للقرارات الدقيقة، الشغف، الثقة، والسرعة فى الوصول للنتائج. نحن نؤمن أن الشباب هم صناع التغيير.
            </p>
          </Col>
          <Col md={6}>
            <div className="bg-white p-3 rounded shadow-sm mb-3">
              <p className="mb-1 fw-bold text-primary">"منصة توسع من خبراتك"</p>
              <small className="text-muted">بيئة العمل ودودة للغاية، التكنولوجيا هنا تتحدى قدراتك وتعلمك الكثير في وقت قليل جداً.</small>
            </div>
            <div className="bg-white p-3 rounded shadow-sm">
              <p className="mb-1 fw-bold text-primary">"التطور أسرع من المتوقع"</p>
              <small className="text-muted">رحلتي هنا هي رحلة العمر. الإدارة تستثمر في الشباب والأفكار المبتكرة لتنمو بشكل غير مسبوق.</small>
            </div>
          </Col>
        </Row>
      </div>

      {/* 4. أسئلة مكررة واعرف أكثر عن صحتك */}
      <Row className="g-5 mb-5">
        <Col lg={6}>
          <h4 className="fw-bold mb-4 text-primary">أسئلة مكررة</h4>
          <Accordion defaultActiveKey="0">
            <Accordion.Item eventKey="0">
              <Accordion.Header>ازاي احجز موعد في نفس اليوم؟</Accordion.Header>
              <Accordion.Body>ابحث عن دكاترة في منطقتك، واختار 'اليوم' من المواعيد المتاحة أعلى الصفحة واحجز في أقل من دقيقة.</Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="1">
              <Accordion.Header>ازاي ابحث عن دكتور تابع للتأمين الخاص بي؟</Accordion.Header>
              <Accordion.Body>اختار شركة التأمين الخاصة بك من محدد البحث اعلى الصفحة وسوف نعرض لك الأطباء المشمولين.</Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="2">
              <Accordion.Header>هل اقدر اختار دكتور حسب الجنس؟</Accordion.Header>
              <Accordion.Body>نعم، تستطيع تحديد نتائج البحث الخاصة بك حسب الجنس من خلال خيارات الفلترة المتقدمة.</Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </Col>
        <Col lg={6}>
          <h4 className="fw-bold mb-4 text-danger">اعرف أكثر عن صحتك</h4>
          <div className="d-flex flex-column gap-3">
            <Card className="border-0 shadow-sm"><Card.Body><strong>ايه هو الطبيب العام؟</strong> يشخص ويعالج المشاكل الجسدية والنفسية العامة.</Card.Body></Card>
            <Card className="border-0 shadow-sm"><Card.Body><strong>أعراض نقص فيتامين د؟</strong> التعب، الألم العضلي، وتغيرات في الشعر والأظافر.</Card.Body></Card>
            <Card className="border-0 shadow-sm"><Card.Body><strong>ايه هو تحليل السكر التراكمي؟</strong> فحص لتقييم فعالية العلاج ومدى التزام المريض به (يجرى كل 3 أشهر).</Card.Body></Card>
          </div>
        </Col>
      </Row>

      {/* 5. ميدي بوك في الصحافة */}
      <h3 className="fw-bold text-center mb-4 mt-5">الصحافة</h3>
      <Row className="g-4">
        <Col md={4}>
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body>
              <Badge bg="success" className="mb-2">May 2026</Badge>
              <h6 className="fw-bold">Medical platform secures $10M Funding</h6>
              <p className="small text-muted mb-0">MediBook, the leading MENA healthcare startup, secures funding to expand into new markets and integrate AI diagnostics.</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body>
              <Badge bg="primary" className="mb-2">March 2026</Badge>
              <h6 className="fw-bold">How MediBook is Solving Patient Pains</h6>
              <p className="small text-muted mb-0">With over a million patients, the platform drastically reduced clinic waiting times across major governorates.</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body>
              <Badge bg="danger" className="mb-2">Jan 2026</Badge>
              <h6 className="fw-bold">Most Impactful Innovators of the Year</h6>
              <p className="small text-muted mb-0">The founders of MediBook recognized for challenging the status quo and providing seamless digital healthcare access.</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}