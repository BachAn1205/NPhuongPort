export interface TranslationData {
  common: {
    name: string;
    englishName: string;
    shortTitle: string;
    history: string;
    arts: string;
    socialImpact: string;
    downloadCv: string;
    downloadCvNote: string;
    explorePortfolio: string;
    getInTouch: string;
    waitingInfo: string;
    waitingPhoto: string;
    allRightsReserved: string;
    copyrightYear: string;
    hanoiVietnam: string;
    sendMessage: string;
    sincerely: string;
  };
  nav: {
    about: string;
    aboutDesc: string;
    impact: string;
    impactDesc: string;
    arts: string;
    artsDesc: string;
    honors: string;
    honorsDesc: string;
    contact: string;
    contactDesc: string;
    academicPortfolio: string;
  };
  topBar: {
    pills: {
      history: string;
      arts: string;
      impact: string;
    };
  };
  hero: {
    classLabel: string;
    classYear: string;
    leadStatement: string;
    leadPrompt: string;
    inspireTitle: string;
  };
  about: {
    badge: string;
    headlinePart1: string;
    headlineHighlight: string;
    headlinePart2: string;
    cardBadge: string;
    schoolSubtitle: string;
    portraitLabel: string;
    narrativeParagraphs: string[];
    bodyPendingTitle: string;
    bodyPendingLead: string;
    coreQuestions: {
      q1Title: string;
      q1Desc: string;
      q2Title: string;
      q2Desc: string;
      q3Title: string;
      q3Desc: string;
      q4Title: string;
      q4Desc: string;
    };
    pullQuoteBadge: string;
    pullQuoteText: string;
    interestsBadge: string;
    academicInterests: string[];
    researchBadge: string;
    researchTitle: string;
    researchDesc: string;
    researchStatus: string;
  };
  projects: {
    badge: string;
    headlinePart1: string;
    headlineHighlight: string;
    subhead: string;
    tabHshk: string;
    tabAdvisor: string;
    hshk: {
      title: string;
      subtitle: string;
      role: string;
      timeline: string;
      overview: string;
      metrics: { value: string; label: string }[];
      responsibilities: string[];
      reflection?: string;
      reflectionPrompt?: string;
      imageLabel: string;
    };
    advisor: {
      title: string;
      subtitle: string;
      role: string;
      timeline: string;
      overview: string;
      metrics: { value: string; label: string }[];
      responsibilities: string[];
      reflection?: string;
      reflectionPrompt?: string;
      imageLabel: string;
    };
  };
  services: {
    badge: string;
    headlinePart1: string;
    headlineHighlight: string;
    subhead: string;
    works: {
      id: string;
      title: string;
      role: string;
      timeline: string;
      imageLabel: string;
      videoUrl?: string;
      tags: string[];
      details: string[];
      reflection?: string;
      reflectionPrompt?: string;
    }[];
  };
  stats: {
    badge: string;
    headline: string;
    bgLabel: string;
    stat1: { value: string; label: string };
    stat2: { value: string; label: string };
    stat3: { value: string; label: string };
    stat4: { value: string; label: string };
  };
  awards: {
    badge: string;
    headlinePart1: string;
    headlineHighlight: string;
    counterBadge: string;
    counterLabel: string;
    honorsTitle: string;
    leadershipTitlePart1: string;
    leadershipTitleHighlight: string;
    affiliationsTitle: string;
    skillsTitle: string;
    languagesLabel: string;
    languagesValue: string;
    coreSkillsLabel: string;
    coreSkills: string[];
    honorsList: {
      title: string;
      category: string;
      year: string;
    }[];
    leadershipList: {
      title: string;
      role: string;
      timeline: string;
      description: string;
    }[];
    affiliations: string[];
  };
  blog: {
    badge: string;
    headlinePart1: string;
    headlineHighlight: string;
    subhead: string;
    posts: {
      title: string;
      category: string;
      status: string;
      imageLabel: string;
    }[];
  };
  testimonials: {
    badge: string;
    headline: string;
    subhead: string;
    items: {
      name: string;
      role: string;
      quotePrompt: string;
    }[];
  };
  contact: {
    badge: string;
    headline: string;
    subhead: string;
    form: {
      greeting: string;
      namePlaceholder: string;
      emailConnector: string;
      emailPlaceholder: string;
      regardingConnector: string;
      regardingPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      successTitle: string;
      successMessage: string;
    };
    directCards: {
      emailLabel: string;
      emailValue: string;
      locationLabel: string;
      locationValue: string;
      cvLabel: string;
      cvValue: string;
    };
  };
  footer: {
    badge: string;
    headline: string;
    desc: string;
    ctaButton: string;
    emailLabel: string;
    locationLabel: string;
    locationSub: string;
    cvLabel: string;
    socialLabel: string;
    socialValue: string;
    quote: string;
  };
}

export const translations: Record<"vi" | "en", TranslationData> = {
  vi: {
    common: {
      name: "Đỗ Vũ Nam Phương",
      englishName: "Do Vu Nam Phuong",
      shortTitle: "Học sinh Chuyên Sử • Hà Nội, Việt Nam",
      history: "Lịch sử",
      arts: "Nghệ thuật",
      socialImpact: "Tác động xã hội",
      downloadCv: "Tải CV đầy đủ (PDF)",
      downloadCvNote: "[Đang đợi thông tin: Link to Resume]",
      explorePortfolio: "Khám phá Portfolio",
      getInTouch: "Kết nối ngay",
      waitingInfo: "Đang đợi thông tin",
      waitingPhoto: "Chờ bổ sung ảnh",
      allRightsReserved: "Bảo lưu mọi quyền.",
      copyrightYear: "© 2025 – 2027 Đỗ Vũ Nam Phương",
      hanoiVietnam: "Hà Nội, Việt Nam",
      sendMessage: "Gửi lời nhắn",
      sincerely: "Trân trọng,",
    },
    nav: {
      about: "Giới thiệu",
      aboutDesc: "Lịch sử, Tuổi trẻ & Kể chuyện con người",
      impact: "Giáo dục & Cộng đồng",
      impactDesc: "High School Help Kit (70k+ theo dõi) • Gia sư Lịch sử và Ngữ văn",
      arts: "Nghệ thuật & Văn hóa",
      artsDesc: "Nhạc kịch GALA'25: Hồi Ức Vỡ • Video văn hóa • Piano 12+ năm",
      honors: "Thành tích & Hoạt động",
      honorsDesc: "Giải Nhất & Ba HSG Sử Thành phố • HoHA Head of HR",
      contact: "Liên hệ & Hồ sơ",
      contactDesc: "Hà Nội, Việt Nam • Kết nối hợp tác",
      academicPortfolio: "Hồ sơ Học thuật & Hoạt động",
    },
    topBar: {
      pills: {
        history: "Lịch sử",
        arts: "Nghệ thuật",
        impact: "Tác động Xã hội",
      },
    },
    hero: {
      classLabel: "khóa",
      classYear: "2027",
      leadStatement:
        "Mình muốn tìm hiểu xem lịch sử đã bỏ sót câu chuyện của ai, và người trẻ có thể kể lại những câu chuyện ấy bằng chính tiếng nói của mình như thế nào.",
      leadPrompt:
        "Câu mở đầu (15-20 từ) giới thiệu điều em đang quan tâm tìm hiểu về mối liên kết giữa lịch sử, đời sống người trẻ và nghệ thuật kể chuyện.",
      inspireTitle: "truyền cảm hứng",
    },
    about: {
      badge: "01 giới thiệu",
      headlinePart1: "Khoa học xã hội, lịch sử & ",
      headlineHighlight: "nghệ thuật kể chuyện con người",
      headlinePart2: "",
      cardBadge: "tiểu sử & câu chuyện cá nhân",
      schoolSubtitle: "Lịch sử • Nghệ thuật • Tác động Xã hội",
      portraitLabel: "Ảnh chân dung",
      narrativeParagraphs: [
        "Những năm đầu ở lớp Chuyên Sử, mình đi tìm lịch sử qua những sự kiện và mốc thời gian. Đến khi cùng các bạn làm một video ngắn về thói quen thường nhật của người Hà Nội, mình nhận ra lịch sử nằm ngay trong những điều con người làm một cách vô thức. Một thói quen chính là phần lịch sử chưa từng được ghi vào sách giáo khoa. Giờ đây, mình cũng nhìn thế hệ mình như vậy, tự hỏi đâu là những nếp sống chúng mình thừa hưởng và đâu là những điều chúng mình đang tự bồi đắp.",
        "Cùng một sự tò mò về con người đã nối kết tất cả những việc mình làm. Một em học sinh lớp 9 băn khoăn nên ôn chương nào, một nhân vật trong vở nhạc kịch, hay một câu nhạc trên phím đàn piano: mỗi điều đều mang theo một tâm tư chưa nói thành lời. Việc điều hành các nhóm học tập, dạy gia sư miễn phí và chơi đàn đã dạy mình rằng con người chỉ thật sự mở lòng khi có ai đó lắng nghe trước khi vội vàng trả lời.",
        "Hà Nội dạy mình cách quan sát rất nhiều điều, nhưng điều thành phố này chưa thể trả lời là nét sinh hoạt nào thuộc về riêng nó. Liệu những người bạn cùng thế hệ ở Seoul hay Hồng Kông có còn giữ những nghi thức nhỏ bé tương tự, và điều gì đã giúp chúng bền bỉ qua thời gian? Lên đại học, mình muốn đối chiếu các xã hội với nhau, để những gì mình quan sát được ở quê hương trở thành điều mình có thể lý giải.",
      ],
      bodyPendingTitle: "[Đang đợi thông tin: Câu chuyện cá nhân (150–220 từ)]",
      bodyPendingLead: "4 định hướng nội dung cốt lõi của bài viết:",
      coreQuestions: {
        q1Title: "Vì sao chọn Chuyên Sử?",
        q1Desc: "Điều gì về lịch sử và khoa học xã hội khiến bạn say mê (cách con người tư duy, cách xã hội vận hành qua các thời kỳ, bài học từ quá khứ)?",
        q2Title: "Sự kết hợp học thuật & ngoại khóa:",
        q2Desc: "Việc học Sử ảnh hưởng thế nào đến cách bạn làm dự án cộng đồng (HSHK) và hoạt động nghệ thuật sân khấu?",
        q3Title: "Góc nhìn toàn cầu:",
        q3Desc: "Bạn nhìn nhận vai trò của một học sinh chuyên Sử Việt Nam trong bối cảnh toàn cầu như thế nào (thấu hiểu nguồn cội để bước ra thế giới)?",
        q4Title: "Mục tiêu & định hướng tương lai:",
        q4Desc: "Bạn muốn vận dụng nền tảng lịch sử – xã hội và nghệ thuật này để phát triển điều gì tiếp theo?",
      },
      pullQuoteBadge: "Góc nhìn cá nhân",
      pullQuoteText:
        "Ngoài giờ học, mình thường ngồi bên cây đàn piano như từ năm lên bốn. Mình tập đi tập lại những ô nhịp tĩnh lặng nhiều nhất, vì đó là những đoạn dễ bị vội vã lướt qua nhất. Bên cạnh đó, mình luôn là người bạn hỏi thêm một câu nữa sau khi mọi người đã chuyển sang chuyện khác. Mình chưa từng gặp ai nhàm chán, chỉ có những người chưa từng được hỏi đúng cách.",
      interestsBadge: "Lĩnh vực nghiên cứu & mối quan tâm học thuật",
      academicInterests: [
        "Lịch sử & Văn hóa Việt Nam",
        "Khoa học Xã hội & Nhân văn",
        "Giáo dục Giới trẻ & Tác động Cộng đồng",
        "Nghệ thuật Sân khấu & Nhạc kịch",
        "Piano Cổ điển (12+ năm rèn luyện)",
      ],
      researchBadge: "Nghiên cứu & Báo cáo Độc lập",
      researchTitle: "Lịch sử và Văn hóa Việt Nam qua lăng kính người trẻ",
      researchDesc: "Đề tài nghiên cứu độc lập & báo cáo chuyên sâu",
      researchStatus: "[Đang đợi thông tin: Bổ sung báo cáo/nghiên cứu]",
    },
    projects: {
      badge: "02 giáo dục & tác động cộng đồng",
      headlinePart1: "Tiếp sức thế hệ trẻ ",
      headlineHighlight: "& Giáo dục",
      subhead:
        "Các sáng kiến do học sinh dẫn dắt nhằm mở rộng cơ hội tiếp cận tài liệu học tập hệ thống, định hướng thi cử và hỗ trợ sức khỏe tinh thần cho học sinh lớp 9 ôn thi vào lớp 10 tại Hà Nội.",
      tabHshk: "High School Help Kit",
      tabAdvisor: "Advisor x Advisee",
      hshk: {
        title: "High School Help Kit (HSHK)",
        subtitle: "Cộng đồng giáo dục do học sinh điều hành hỗ trợ sĩ tử lớp 9 trên toàn Hà Nội vượt qua kỳ thi tuyển sinh vào lớp 10 công lập và chuyên.",
        role: "Trưởng ban Chuyên môn (nguyên Trưởng nhóm Sử & Thành viên)",
        timeline: "2024 – Hiện tại",
        overview:
          "High School Help Kit là cộng đồng giáo dục do học sinh vận hành nhằm đồng hành cùng học sinh lớp 9 trên địa bàn Hà Nội trong kỳ thi tuyển sinh vào các trường THPT công lập và chuyên.",
        metrics: [
          { value: "70.000+", label: "người theo dõi dự án" },
          { value: "14+", label: "nhóm học tập Facebook (7k–16k TV/nhóm)" },
          { value: "~600", label: "học sinh & phụ huynh tại Unboxing Day 2025" },
          { value: "550+", label: "học sinh tham dự các buổi chia sẻ chiến lược thi" },
        ],
        responsibilities: [
          "Điều hành hơn 14 nhóm học tập trên Facebook (7.000–16.000 thành viên/nhóm; 70.000+ người theo dõi dự án), duy trì đều đặn 17+ bài viết chuyên môn mỗi tháng trên mỗi nhóm suốt 8 tháng (trung bình 450 học sinh tiếp cận/bài) cùng 14 nhóm chat tư vấn và chiến dịch chăm sóc sức khỏe tinh thần (Letters to You).",
          "Đồng điều phối sự kiện Unboxing Day 2025 đón tiếp gần 600 học sinh và phụ huynh, tích hợp tư vấn 1-1, 6 phòng chuyên biệt các trường chuyên, không gian Bảo tàng tương tác cùng các phiên trao đổi với chuyên gia tâm lý và dinh dưỡng.",
          "Dẫn dắt Nhóm môn Lịch sử tổng hợp 100+ tài liệu ôn tập miễn phí và xuất bản 50+ bài viết học thuật – định hướng (2024–2025), trực tiếp hướng dẫn hơn 100 thí sinh lớp 9.",
          "Trực tiếp chia sẻ chiến lược làm bài thi cho 550+ học sinh với vai trò Diễn giả 1-1 (Unboxing Day 2024, 50+ học sinh) và Diễn giả Bảo tàng (Maska 2025, 500+ học sinh).",
        ],
        reflectionPrompt:
          "Việc quản lý một đội ngũ trẻ và phục vụ cộng đồng 70k+ học sinh dạy bạn điều gì về lãnh đạo? Bài học lớn nhất là gì?",
        imageLabel: "Dự án High School Help Kit (HSHK) / Unboxing Day 2025",
      },
      advisor: {
        title: "Dự án Advisor x Advisee 2025",
        subtitle: "Chương trình gia sư tình nguyện môn Lịch sử & Ngữ văn cho học sinh lớp 9",
        role: "Gia sư Tình nguyện môn Lịch sử & Ngữ văn",
        timeline: "2025",
        overview:
          "Chương trình dạy học miễn phí môn Lịch sử và Ngữ văn dành cho học sinh lớp 9 có hoàn cảnh khó khăn ôn thi vào lớp 10 công lập và chuyên tại Hà Nội.",
        metrics: [
          { value: "Miễn phí", label: "gia sư Lịch sử & Ngữ văn cho học sinh khó khăn" },
          { value: "Tự biên soạn", label: "giáo án & slide bài giảng hệ thống" },
          { value: "Lịch sử & Ngữ văn", label: "chuẩn đầu ra tuyển sinh lớp 10 chuyên" },
        ],
        responsibilities: [
          "Trực tiếp dạy kèm miễn phí môn Lịch sử và Ngữ văn cho các em học sinh lớp 9 có hoàn cảnh khó khăn đang ôn thi vào các trường THPT công lập và chuyên tại Hà Nội.",
          "Tự xây dựng giáo án chi tiết và hệ thống slide bài giảng từ đầu nhằm mở rộng cơ hội ôn thi bài bản vượt ra ngoài các lớp học thêm thu phí.",
        ],
        reflection:
          "Khi còn là thí sinh, mình nhìn áp lực như khoảng cách giữa điểm số của bản thân và điểm chuẩn. Đó là vấn đề của riêng mình, và cách giải quyết là học chăm hơn.\nKhi trở thành gia sư, mình nhìn thấy những điều điểm số không thể hiện hết. Có em không có điều kiện học thêm. Có em chưa biết lập kế hoạch ôn tập. Có em thuộc bài rất kỹ nhưng lại sợ làm bố mẹ thất vọng. Học chăm hơn không thể giải quyết hết những điều đó.\nMình từng nghĩ tất cả chúng mình đều đang bước vào cùng một kỳ thi. Giờ mình hiểu chúng mình chỉ cùng làm chung một tờ đề thi mà thôi.",
        reflectionPrompt:
          "Chia sẻ cảm nhận khi từ một thí sinh đi thi trở thành người hướng dẫn, áp lực thi cử và sự đồng hành cùng các em học sinh lớp 9.",
        imageLabel: "Dự án Advisor x Advisee 2025 / Hoạt động giảng dạy & cố vấn",
      },
    },
    services: {
      badge: "03 nghệ thuật & văn hóa",
      headlinePart1: "Kể chuyện qua ",
      headlineHighlight: "Nghệ thuật & Âm nhạc",
      subhead: "Các vở diễn sân khấu, kể chuyện bằng hình ảnh và biểu diễn nhạc cổ điển khám phá ký ức lịch sử, nếp sống đô thị và sức bền bỉ của con người.",
      works: [
        {
          id: "gala25",
          title: "Nhạc kịch GALA'25: \"Hồi Ức Vỡ\" (Shattered Memories)",
          role: "Nữ diễn viên chính nhạc kịch gốc (Vai \"Clara\")",
          timeline: "2025",
          imageLabel: "Hình ảnh biểu diễn Nhạc kịch GALA'25: Hồi Ức Vỡ (Vai Clara)",
          videoUrl: "https://youtu.be/yywH1HC79N4",
          tags: ["Nữ chính", "1.000+ Khán giả", "Chuyên Ams", "Nhạc kịch gốc"],
          details: [
            "Đảm nhận vai chính Clara trong vở nhạc kịch sân khấu nguyên tác lấy bối cảnh nước Mỹ cuối thế kỷ XX — một cô gái trẻ đối diện với sang chấn quá khứ và ký ức đánh mất, khai thác chủ đề gia đình, lý tưởng cá nhân và sự chữa lành cảm xúc trước hơn 1.000 khán giả.",
            "Thực hiện nghiên cứu lịch sử – xã hội về nước Mỹ cuối thế kỷ XX và tâm lý học sang chấn để làm nền tảng nhập vai xuyên suốt nhiều tháng tập luyện.",
          ],
          reflection:
            "Clara sống ở nước Mỹ cuối thế kỷ XX, khi rối loạn căng thẳng sau sang chấn chỉ mới được công nhận là một chẩn đoán chính thức. Thay vì gọi tên nỗi đau, cô trốn chạy khỏi nó: sau khi em gái mất trong một vụ hỏa hoạn, cô dựng nên một thế giới trong mơ nơi Ashley vẫn còn sống. Chi tiết khiến mình suy nghĩ lâu nhất là chính Ashley trong tưởng tượng ấy mới là người nói với cô rằng đó không phải lỗi của cô. Clara chỉ có thể tự tha thứ cho mình qua giọng nói của một người khác.\nHóa thân vào Clara dạy mình rằng đồng cảm không phải là bảo ai đó hãy bước tiếp. Đồng cảm là ở lại đủ lâu để lắng nghe những điều họ không thể thốt thành lời.",
        },
        {
          id: "classical-piano",
          title: "Biểu diễn Piano Cổ điển & Đào tạo Cá nhân",
          role: "Học viên Độc lập (Kèm riêng 1-1)",
          timeline: "2013 – Hiện tại",
          imageLabel: "Hình ảnh Biểu diễn Piano Cổ điển tại Le Rythme Concert",
          tags: ["Nhạc Cổ điển", "12+ Năm rèn luyện", "Le Rythme Concert", "Hòa nhạc"],
          details: [
            "Theo đuổi hơn 12 năm rèn luyện piano cổ điển cá nhân hóa từ năm 4 tuổi dưới sự hướng dẫn 1-1, nuôi dưỡng cảm thụ âm nhạc chuyên sâu và kỷ luật tự luyện tập ngoài lộ trình nhạc viện.",
            "Biểu diễn độc tấu các tác phẩm cổ điển tại chuỗi hòa nhạc Le Rythme Concert (2022–2023), trực tiếp hỗ trợ khả năng giữ nhịp thanh nhạc, điều tiết cảm xúc và bản lĩnh sân khấu cho vở nhạc kịch GALA'25.",
          ],
          reflection:
            "Mình ngồi vào đàn piano lần đầu năm bốn tuổi, và từ đó chưa từng thật sự rời đi. Không có lộ trình nhạc viện hay tấm bằng chuyên nghiệp nào để hướng tới, chỉ có mình và một câu nhạc mình vẫn chưa đánh trọn vẹn.\nMình từng nghĩ đam mê nhất định phải dẫn tới một đích đến nào đó. Cây đàn piano đã ở bên mình hơn mười hai năm, và chưa một lần hỏi mình đang đi về đâu.",
        },
        {
          id: "hanoi-culture",
          title: "Dự án Khám phá Văn hóa Hà Nội – Video Quảng bá Ngắn",
          role: "Nghiên cứu Nội dung & Đồng sản xuất (Chiến dịch Khối 12)",
          timeline: "2026",
          imageLabel: "Hình ảnh Dự án Video Khám phá Văn hóa Hà Nội / Dẫn hiện trường",
          videoUrl: "https://youtu.be/hoIXMMMH9ZY",
          tags: ["Video Ngắn", "Văn hóa Hà Nội", "Nếp sống Đô thị", "Kể chuyện"],
          details: [
            "Nghiên cứu và tổng hợp các tập quán văn hóa thường nhật của người dân Hà Nội thành một video ngắn quảng bá cho chiến dịch Khối 12.",
            "Kết nối những nếp sinh hoạt đô thị bình dị với bản sắc của người trẻ hôm nay thông qua ngôn ngữ hình ảnh gần gũi.",
          ],
        },
        {
          id: "historical-stage",
          title: "Tái hiện Lịch sử trên Sân khấu – Chương trình Khối Chuyên Sử",
          role: "Đồng sáng tạo & Điều phối Sản xuất (Hội diễn Văn hóa Trường)",
          timeline: "2025",
          imageLabel: "Hình ảnh Tái hiện Lịch sử trên Sân khấu Học đường Chuyên Sử Ams",
          videoUrl: "https://youtu.be/7mF4z7d4e7Q",
          tags: ["Kịch Lịch sử", "Sân khấu", "Di sản Việt Nam", "Sử Ams"],
          details: [
            "Cùng các thành viên trong khối xây dựng kịch bản kể chuyện, dàn dựng sân khấu và đạo cụ cho tiết mục tái hiện lịch sử trực tiếp, kết nối di sản Việt Nam với sức mạnh bền bỉ của người mẹ.",
            "Trình diễn trước đông đảo học sinh và thầy cô trong khuôn khổ hội diễn văn hóa thường niên của trường.",
          ],
        },
      ],
    },
    stats: {
      badge: "thành tích học thuật xuất sắc",
      headline: "Tinh thần kỷ luật, sự tò mò trí tuệ & khả năng lãnh đạo",
      bgLabel: "Hình ảnh trường THPT Chuyên Hà Nội - Amsterdam / Không gian học tập",
      stat1: { value: "9.6 / 10", label: "GPA Lớp 11 (GPA Lớp 10: 9.4)" },
      stat2: { value: "7.5", label: "Chứng chỉ IELTS Academic Overall" },
      stat3: { value: "1510", label: "Điểm SAT (Digital SAT)" },
      stat4: { value: "2027", label: "Khối Chuyên Sử • THPT Chuyên Hà Nội - Amsterdam" },
    },
    awards: {
      badge: "04 thành tích & hoạt động ngoại khóa",
      headlinePart1: "Giải thưởng học thuật & ",
      headlineHighlight: "Vị trí lãnh đạo",
      counterBadge: "học thuật & nghệ thuật",
      counterLabel: "Giải thưởng & Danh hiệu tiêu biểu",
      honorsTitle: "Giải thưởng & Thành tích Học thuật",
      leadershipTitlePart1: "Hoạt động Ngoại khóa & Vai trò ",
      leadershipTitleHighlight: "Lãnh đạo",
      affiliationsTitle: "Các tổ chức & Đơn vị đồng hành",
      skillsTitle: "Ngôn ngữ & Kỹ năng cốt lõi",
      languagesLabel: "Ngôn ngữ:",
      languagesValue: "Tiếng Việt (Bản ngữ) • Tiếng Anh (Thành thạo học thuật — IELTS 7.5)",
      coreSkillsLabel: "Kỹ năng cốt lõi:",
      coreSkills: [
        "Điều phối cộng đồng",
        "Diễn thuyết trước công chúng",
        "Thiết kế giáo trình",
        "Nghiên cứu lịch sử",
        "Vận hành liên nhóm",
      ],
      honorsList: [
        {
          title: "Giải Ba Kỳ thi HSG Lịch sử cấp Thành phố Hà Nội (Bảng THPT)",
          category: "Sở Giáo dục & Đào tạo Hà Nội",
          year: "2026",
        },
        {
          title: "Danh hiệu Học sinh Xuất sắc & Học bổng Khuyến khích Học tập (4 học kỳ liên tiếp)",
          category: "Trường THPT Chuyên Hà Nội - Amsterdam",
          year: "2024 – 2026",
        },
        {
          title: "Á khoa Kỳ thi vào 10 Chuyên Lịch sử Trường THPT Chuyên Hà Nội - Amsterdam",
          category: "Kỳ thi Tuyển sinh vào lớp 10 Chuyên",
          year: "2024",
        },
        {
          title: "Học bổng Khuyến khích Học tập dành cho Học sinh Xuất sắc",
          category: "Sở Giáo dục & Đào tạo Hà Nội",
          year: "2024",
        },
        {
          title: "Giải Nhất Kỳ thi HSG Lịch sử cấp Thành phố Hà Nội (Bảng THCS)",
          category: "Lớp 9 • Sở Giáo dục & Đào tạo Hà Nội",
          year: "2024",
        },
        {
          title: "Huy chương Bạc (2023) & Giải Khuyến khích (2022) Hòa nhạc Piano Le Rythme",
          category: "Biểu diễn độc tấu Piano Cổ điển",
          year: "2022 – 2023",
        },
      ],
      leadershipList: [
        {
          title: "Humans of Hanoi - Amsterdam High School (HoHA)",
          role: "Trưởng ban Nhân sự (CLB & Humanoid Mùa 9; nguyên Thành viên HR & OC Mùa 8)",
          timeline: "2024 – 2026",
          description:
            "Dẫn dắt công tác tuyển chọn ứng viên và điều phối vận hành nội bộ cho tổ chức kể chuyện con người của học sinh trường Ams, ghi lại bản sắc đô thị Hà Nội. Quản lý điều phối tình nguyện viên và hậu cần cho Triển lãm Humanoid (2025, 2026), Humanoid Race Day (2026 - khám phá lịch sử đô thị) và The Merry Express (2025, 2026).",
        },
        {
          title: "Khối Chuyên Sử – THPT Chuyên Hà Nội - Amsterdam",
          role: "Phó Khối trưởng",
          timeline: "06/2024 – 11/2025",
          description:
            "Trực tiếp điều phối hậu cần, ngân sách và kế hoạch sáng tạo cho học sinh Khối Chuyên Sử (lớp 10–12) qua các chương trình Trại Khối (\"Quá khứ nối tiếp Tương lai\") và Ngày hội Khiêu vũ (\"Vượt lên chính mình\").",
        },
        {
          title: "Camp Blast 2025: Sunny Land",
          role: "Tình nguyện viên Thanh niên",
          timeline: "2025",
          description:
            "Hoàn thành hơn 2 tháng tập huấn giáo trình và trực tiếp quản lý, hướng dẫn các em nhỏ xuyên suốt trại hè 6 ngày đa lĩnh vực (Khoa học, Cảm xúc, Văn hóa, Thể thao), tổ chức các workshop hằng ngày rèn kỹ năng làm việc nhóm và nhận thức xã hội.",
        },
      ],
      affiliations: [
        "Khối Chuyên Sử Ams",
        "Humans of Hanoi-Amsterdam (HoHA)",
        "High School Help Kit (HSHK)",
        "Le Rythme Concert Series",
        "Camp Blast 2025",
      ],
    },
    blog: {
      badge: "bài viết & nghiên cứu",
      headlinePart1: "Góc nhìn lịch sử, ",
      headlineHighlight: "tiểu luận & phản tư",
      subhead: "Các bài viết, góc nhìn học thuật và tài liệu nghiên cứu độc lập",
      posts: [
        {
          title: "Lịch sử và Văn hóa Việt Nam qua lăng kính người trẻ",
          category: "Nghiên cứu độc lập",
          status: "[Đang đợi thông tin: Báo cáo nghiên cứu]",
          imageLabel: "Hình ảnh nghiên cứu Lịch sử & Văn hóa Việt Nam",
        },
        {
          title: "Hồi Ức Vỡ: Góc nhìn lịch sử & tâm lý nhân vật qua nghệ thuật sân khấu",
          category: "Tiểu luận nghệ thuật",
          status: "[Đang đợi thông tin: Bài viết phản tư]",
          imageLabel: "Hình ảnh sân khấu kịch & tư liệu nhân vật",
        },
        {
          title: "Phương pháp tư duy dòng sự kiện & kỹ năng viết luận chuyên Sử",
          category: "Tài liệu học thuật",
          status: "[Đang đợi thông tin: Bài viết chia sẻ]",
          imageLabel: "Hình ảnh tài liệu & sơ đồ tư duy Lịch sử",
        },
      ],
    },
    testimonials: {
      badge: "cộng đồng & sự đồng hành",
      headline: "Tiếng nói & Chia sẻ từ bạn bè, thầy cô",
      subhead: "Góc nhìn và cảm nhận từ thầy cô, đồng đội và các em học sinh đồng hành",
      items: [
        {
          name: "[Đang đợi thông tin: Họ tên]",
          role: "Cố vấn / Giáo viên hướng dẫn môn Lịch sử",
          quotePrompt: "Cảm nhận và nhận xét từ thầy cô, cố vấn học thuật môn Lịch sử trường Ams",
        },
        {
          name: "[Đang đợi thông tin: Họ tên]",
          role: "Đồng nghiệp Ban điều hành High School Help Kit",
          quotePrompt: "Chia sẻ về trải nghiệm làm việc cùng Nam Phương tại HSHK và sự kiện Unboxing Day",
        },
        {
          name: "[Đang đợi thông tin: Họ tên]",
          role: "Học sinh được cố vấn (Dự án Advisor x Advisee)",
          quotePrompt: "Cảm nhận của học sinh lớp 9 về sự đồng hành và phương pháp ôn thi chuyên Sử",
        },
        {
          name: "[Đang đợi thông tin: Họ tên]",
          role: "Thành viên Khối Chuyên Sử / CLB HoHA Ams",
          quotePrompt: "Đánh giá về tinh thần trách nhiệm và khả năng kết nối trong các hoạt động ngoại khóa",
        },
      ],
    },
    contact: {
      badge: "05 liên hệ & cv",
      headline: "Kết nối & Cùng kiến tạo những câu chuyện ý nghĩa",
      subhead:
        "Mở rộng cơ hội hợp tác trong các dự án cộng đồng, nghiên cứu văn hóa – lịch sử, và hoạt động nghệ thuật.",
      form: {
        greeting: "Xin chào Nam Phương, tôi là",
        namePlaceholder: "họ và tên",
        emailConnector: "email của tôi là",
        emailPlaceholder: "địa chỉ email",
        regardingConnector: "tôi muốn liên hệ về",
        regardingPlaceholder: "dự án cộng đồng, nghiên cứu, nghệ thuật...",
        messageLabel: "Nội dung chi tiết:",
        messagePlaceholder: "Chia sẻ ý tưởng, mục tiêu hoặc lời nhắn gửi của bạn...",
        submitButton: "Gửi lời nhắn",
        successTitle: "Cảm ơn bạn đã gửi lời nhắn!",
        successMessage: "Nam Phương sẽ phản hồi tới bạn qua email sớm nhất có thể.",
      },
      directCards: {
        emailLabel: "Email Liên Hệ",
        emailValue: "dovunamphuong1204@gmail.com",
        locationLabel: "Địa Điểm",
        locationValue: "Hà Nội, Việt Nam",
        cvLabel: "Hồ sơ / Resume",
        cvValue: "NAM PHUONG RESUME.pdf",
      },
    },
    footer: {
      badge: "kết nối",
      headline: "Cùng lưu giữ ký ức, truyền cảm hứng cho tương lai",
      desc: "Mở rộng cơ hội hợp tác trong các dự án cộng đồng, nghiên cứu văn hóa – lịch sử, và hoạt động nghệ thuật.",
      ctaButton: "Gửi lời nhắn",
      emailLabel: "Email Liên Hệ",
      locationLabel: "Địa Điểm",
      locationSub: "Trường THPT Chuyên Hà Nội - Amsterdam",
      cvLabel: "Resume / CV",
      socialLabel: "Mạng Xã Hội",
      socialValue: "[Đang đợi thông tin: Facebook / LinkedIn]",
      quote: "Gìn giữ quá khứ, truyền cảm hứng cho tương lai.",
    },
  },
  en: {
    common: {
      name: "Do Vu Nam Phuong",
      englishName: "Do Vu Nam Phuong",
      shortTitle: "History-Specialized Student • Hanoi, Vietnam",
      history: "History",
      arts: "Arts",
      socialImpact: "Social Impact",
      downloadCv: "Download Full CV (PDF)",
      downloadCvNote: "[Pending: Link to Resume]",
      explorePortfolio: "Explore Portfolio",
      getInTouch: "Get in Touch",
      waitingInfo: "Pending details",
      waitingPhoto: "Photo placeholder",
      allRightsReserved: "All rights reserved.",
      copyrightYear: "© 2025 – 2027 Do Vu Nam Phuong",
      hanoiVietnam: "Hanoi, Vietnam",
      sendMessage: "Send Message",
      sincerely: "Sincerely,",
    },
    nav: {
      about: "About",
      aboutDesc: "History, Youth & Human Stories",
      impact: "Education & Impact",
      impactDesc: "High School Help Kit (70k+ reach) • History & Literature Tutoring",
      arts: "Artistic & Cultural",
      artsDesc: "GALA'25 Musical: Shattered Memories • Hanoi Cultural Video • Piano 12+ Yrs",
      honors: "Leadership & Honors",
      honorsDesc: "Hanoi City History 1st & 3rd Prizes • HoHA Head of HR",
      contact: "Contact & CV",
      contactDesc: "Hanoi, Vietnam • Get in Touch",
      academicPortfolio: "Academic Portfolio & Resume",
    },
    topBar: {
      pills: {
        history: "History",
        arts: "Arts",
        impact: "Social Impact",
      },
    },
    hero: {
      classLabel: "class",
      classYear: "2027",
      leadStatement:
        "I want to know whose stories history leaves out, and how young people can tell them in their own voices.",
      leadPrompt:
        "Opening statement (15–20 words) introducing your passion for the connection between history, youth culture, and the art of storytelling.",
      inspireTitle: "inspire",
    },
    about: {
      badge: "01 about",
      headlinePart1: "Social sciences, history & ",
      headlineHighlight: "human storytelling",
      headlinePart2: "",
      cardBadge: "short bio & personal narrative",
      schoolSubtitle: "History • Arts • Social Impact",
      portraitLabel: "Portrait Photo",
      narrativeParagraphs: [
        "Throughout my early year in the History-specialized class, I looked for histories and dates. Then my classmates and I made a short video about the everyday habits of Hanoians, and I found it in things people do without thinking. A habit is history that never made into a textbook. Now I look at my own generation the same way, and ask which of our routines we inherited and which we are investing.",
        "The same curious about people connects the things I do. A ninth grader asking which chapter to revise, a character in a musical, a phrase on the piano: each carries something unsaid. Running study groups, tutoring for free and playing piano have taught me that people open up when someone listens before answering.",
        "Hanoi taught me to notice many things, but what it cannot tell me is which of its habits are its own. Do neighbours in Seoul or Hong Kong hold on to the same small rituals, and what made them last? At university, I want to compare societies, so that what I notice at home becomes something I can explain.",
      ],
      bodyPendingTitle: "[Pending: Personal Narrative (150–220 words)]",
      bodyPendingLead: "4 core narrative directions:",
      coreQuestions: {
        q1Title: "Why History?",
        q1Desc: "What fascinates you about history and social sciences (human intellect, societal evolution across eras, wisdom drawn from the past)?",
        q2Title: "Academic & Extracurricular Synergy:",
        q2Desc: "How does studying history enrich the way you lead community initiatives (HSHK) and perform in theatrical arts?",
        q3Title: "Global Perspective:",
        q3Desc: "How do you perceive the role of a Vietnamese history-specialized student on the international stage (grounded in heritage, looking outward)?",
        q4Title: "Future Aspirations:",
        q4Desc: "How do you intend to leverage this foundation in history, social sciences, and the arts moving forward?",
      },
      pullQuoteBadge: "Personal Perspective",
      pullQuoteText:
        "Outside class, I am usually at the piano, as I have been since I was four. I repeat the quiet bars most, because they are the easiest to rush. Besides, I am the friend who asks one more question after everyone else has moved on. I have never met a boring person, only people nobody has asked properly.",
      interestsBadge: "Academic Interests Tags",
      academicInterests: [
        "Vietnamese History & Heritage",
        "Social Sciences & Humanities",
        "Youth Education & Community Impact",
        "Theatre & Musical Arts",
        "Classical Piano (12+ Years Discipline)",
      ],
      researchBadge: "Research & Independent Study",
      researchTitle: "Vietnamese History & Culture Through the Lens of Youth",
      researchDesc: "Independent research topic & in-depth report",
      researchStatus: "[Pending: Research paper / academic brief]",
    },
    projects: {
      badge: "02 education & community impact",
      headlinePart1: "Empowering youth ",
      headlineHighlight: "& education",
      subhead:
        "Peer-led initiatives expanding access to structured academic resources, exam orientation, and mental-health support for Grade 9 students preparing for Hanoi's high school entrance examinations.",
      tabHshk: "High School Help Kit",
      tabAdvisor: "Advisor x Advisee",
      hshk: {
        title: "High School Help Kit (HSHK)",
        subtitle: "Student-run educational community supporting Grade 9 candidates across Hanoi through high-stakes public and specialized high school admissions.",
        role: "Head of Academic Department (prev. History Group Leader & Member)",
        timeline: "2024 – Present",
        overview:
          "High School Help Kit is a student-run educational community supporting Grade 9 candidates across Hanoi through high-stakes public and specialized high school admissions.",
        metrics: [
          { value: "70,000+", label: "project followers" },
          { value: "14+", label: "Facebook study groups (7k–16k members/group)" },
          { value: "~600", label: "students & parents at Unboxing Day 2025" },
          { value: "550+", label: "students in live exam-strategy sessions" },
        ],
        responsibilities: [
          "Managed 14+ Facebook study groups (7,000–16,000 members per group; 70,000+ project followers), sustaining 17+ monthly academic posts per group over 8 months (averaging 450 students reached per post) alongside 14 active advising chat groups and mental-health initiatives (Letters to You).",
          "Co-managed Unboxing Day 2025 for nearly 600 students and parents, integrating 1-on-1 consultations, 6 specialized high school rooms, an interactive Museum space, and guidance sessions with psychologists and nutritionists.",
          "Led the History Subject Group to curate 100+ free study files and publish 50+ academic and orientation articles (2024–2025), directly guiding 100+ Grade 9 candidates.",
          "Delivered live exam-strategy sessions to 550+ students as a 1-on-1 Speaker (Unboxing Day 2024, 50+ students) and Museum Speaker (Maska 2025, 500+ students).",
        ],
        reflectionPrompt:
          "What did leading a youth team and serving a 70k+ community teach you about leadership? What was your most defining lesson?",
        imageLabel: "High School Help Kit (HSHK) / Unboxing Day 2025",
      },
      advisor: {
        title: "Advisor x Advisee 2025",
        subtitle: "Free History & Literature tutoring and structured exam preparation for underprivileged Grade 9 students",
        role: "History & Literature Volunteer Tutor",
        timeline: "2025",
        overview:
          "Volunteer tutoring program providing free History and Literature preparation for underprivileged Grade 9 students aiming for Hanoi's competitive public and specialized high schools.",
        metrics: [
          { value: "Free", label: "History & Literature tutoring for underprivileged students" },
          { value: "From Scratch", label: "structured lesson plans & slide decks" },
          { value: "History & Lit", label: "specialized 10th grade entrance standards" },
        ],
        responsibilities: [
          "Provided free History and Literature tutoring to underprivileged Grade 9 students preparing for Hanoi's competitive public and specialized high school entrance examinations.",
          "Authored structured lesson plans and instructional slide decks from scratch to expand organized exam preparation beyond paid tutoring centers.",
        ],
        reflection:
          "As a candidate, I saw pressure as the gap between my score and the cut-off. It was my problem, and the solution was to study harder.\nAs a tutor, I saw what a score cannot show. One student had no paid tutor. Another had no study plan. Another knew the lesson well but was afraid of letting her parents down. Studying harder could not solve all of that.\nI used to think we were all sitting the same exam. Now I know we only share the same paper.",
        reflectionPrompt:
          "Reflect on transitioning from a student examinee to a mentor, handling exam pressure, and walking alongside younger peers.",
        imageLabel: "Advisor x Advisee Project 2025 / Tutoring & Mentorship",
      },
    },
    services: {
      badge: "03 artistic & cultural works",
      headlinePart1: "Storytelling through ",
      headlineHighlight: "art & music",
      subhead: "Stage productions, visual storytelling, and classical music performances exploring historical memory, urban routines, and human resilience.",
      works: [
        {
          id: "gala25",
          title: "GALA'25: Hồi Ức Vỡ (Shattered Memories)",
          role: "Original Musical Lead Actress (\"Clara\")",
          timeline: "2025",
          imageLabel: "Musical Theatre GALA'25: Shattered Memories (Role: Clara)",
          videoUrl: "https://youtu.be/yywH1HC79N4",
          tags: ["Lead Actress", "1,000+ Audience", "Ams Gifted", "Original Musical"],
          details: [
            "Anchored an original stage musical set in late 20th-century America, portraying Clara, a young woman confronting past trauma and lost memories, to explore themes of family, personal ideals, and emotional healing before 1,000+ attendees.",
            "Conducted socio-historical research on late 20th-century American society and trauma psychology to ground character interpretation across months of rehearsals.",
          ],
          reflection:
            "Clara lives in late twentieth-century America, when post-traumatic stress had only recently become an official diagnosis. Instead of naming her pain, she hides from it: after her younger sister dies in a fire, she builds a dream world where Ashley is still alive. The detail I thought about longest is that this imagined Ashley is the one who tells her it was not her fault. Clara could forgive herself only in someone else’s voice.\nPlaying her taught me that empathy is not asking someone to move on. It is staying long enough to hear what they cannot say.",
        },
        {
          id: "classical-piano",
          title: "Classical Piano Performance & Private Training",
          role: "Independent Student (1-on-1 Tutelage)",
          timeline: "2013 – Present",
          imageLabel: "Classical Piano Performance at Le Rythme Concert Series",
          tags: ["Classical Music", "12+ Years Discipline", "Le Rythme Concert", "Pianist"],
          details: [
            "Pursued 12+ years of individualized classical piano training since age four via private mentorship, cultivating advanced musicality and independent practice habits outside formal conservatory tracks.",
            "Performed solo classical works at Le Rythme Concert (2022–2023), directly strengthening vocal timing, emotional pacing, and live-stage composure for GALA'25.",
          ],
          reflection:
            "I was four when I first sat at a piano, and I have never really left. There was no conservatory plan and no certificate to work towards, just me and a phrase I still could not get right.\nI used to think a passion had to lead somewhere. The piano has been with me for more than twelve years, and it has never asked me where we are going.",
        },
        {
          id: "hanoi-culture",
          title: "Hanoi Cultural Exploration Project – Promotional Short Video",
          role: "Content Researcher & Co-Producer (Grade 12 Campaign)",
          timeline: "2026",
          imageLabel: "Hanoi Cultural Exploration Project / Promotional Short Video",
          videoUrl: "https://youtu.be/hoIXMMMH9ZY",
          tags: ["Short Video", "Hanoi Culture", "Urban Routines", "Storytelling"],
          details: [
            "Researched and compiled everyday cultural practices of Hanoi residents into a promotional short video for the Grade 12 Campaign.",
            "Connected grassroots urban routines to contemporary youth identity through accessible visual storytelling.",
          ],
        },
        {
          id: "historical-stage",
          title: "Historical Stage Reenactment – History Cohort Showcase",
          role: "Co-Creator & Production Coordinator (Annual School Cultural Competition)",
          timeline: "2025",
          imageLabel: "Historical Stage Reenactment / Ams History Cohort Showcase",
          videoUrl: "https://youtu.be/7mF4z7d4e7Q",
          tags: ["Historical Drama", "Stage Production", "Vietnamese Heritage", "Ams History"],
          details: [
            "Co-developed the narrative concept, staging, and physical props with cohort members for a live historical reenactment intertwining Vietnamese heritage with maternal resilience.",
            "Performed before students and faculty at the annual school cultural competition.",
          ],
        },
      ],
    },
    stats: {
      badge: "academic excellence",
      headline: "Commitment to rigor, intellectual curiosity & leadership",
      bgLabel: "Hanoi - Amsterdam High School for the Gifted / Academic Environment",
      stat1: { value: "9.6 / 10", label: "Grade 11 GPA (Grade 10 GPA: 9.4)" },
      stat2: { value: "7.5", label: "IELTS Academic Overall" },
      stat3: { value: "1510", label: "SAT Score" },
      stat4: { value: "2027", label: "History Major • Hanoi - Amsterdam High School" },
    },
    awards: {
      badge: "04 leadership, activities & honors",
      headlinePart1: "Honors & ",
      headlineHighlight: "extracurricular leadership",
      counterBadge: "academic & artistic",
      counterLabel: "Prominent Honors & Distinctions",
      honorsTitle: "Academic & Artistic Honors",
      leadershipTitlePart1: "Extracurricular Roles & ",
      leadershipTitleHighlight: "Leadership",
      affiliationsTitle: "Associated Organizations & Cohorts",
      skillsTitle: "Languages & Core Skills",
      languagesLabel: "Languages:",
      languagesValue: "Vietnamese (Native) • English (Advanced academic proficiency — IELTS 7.5)",
      coreSkillsLabel: "Core Skills:",
      coreSkills: [
        "Community mobilization",
        "Public speaking",
        "Curriculum design",
        "Historical inquiry",
        "Cross-team operations",
      ],
      honorsList: [
        {
          title: "Third Prize, Hanoi Municipal Excellent Student Competition in History (High School Division)",
          category: "Hanoi Department of Education & Training",
          year: "2026",
        },
        {
          title: "Academic Excellence Award & Merit Scholarship (4 consecutive semesters), Hanoi - Amsterdam High School",
          category: "Academic Merit Distinction",
          year: "2024 – 2026",
        },
        {
          title: "Salutatorian (Ranked 2nd Overall), History-Specialized Entrance Exam, Hanoi - Amsterdam High School",
          category: "Grade 10 Specialized Entrance Examination",
          year: "2024",
        },
        {
          title: "Merit Scholarship for Excellent Students, Hanoi Department of Education and Training",
          category: "Municipal Academic Merit Distinction",
          year: "2024",
        },
        {
          title: "First Prize, Hanoi Municipal Excellent Student Competition in History (Lower Secondary Division)",
          category: "Grade 9 • Hanoi Department of Education & Training",
          year: "2024",
        },
        {
          title: "Silver Medal (2023) & Honorable Mention (2022), Le Rythme Piano Concert",
          category: "Solo Classical Piano Repertoire",
          year: "2022 – 2023",
        },
      ],
      leadershipList: [
        {
          title: "Humans of Hanoi - Amsterdam High School (HoHA)",
          role: "Head of Human Resources (Club & Humanoid Season 9; prev. HR & OC Member, Season 8)",
          timeline: "2024 – 2026",
          description:
            "Led recruitment screening and coordinated internal operations for a student storytelling organization documenting Hanoi's urban identity and community voices. Managed volunteer staffing and logistics across Humanoid Exhibition (2025, 2026), Humanoid Race Day (2026 - urban history exploration), and The Merry Express (2025, 2026).",
        },
        {
          title: "History Specialized Cohort, Hanoi - Amsterdam High School",
          role: "Vice Head",
          timeline: "Jun 2024 – Nov 2025",
          description:
            "Directed logistics, budget coordination, and creative planning for History-specialized students (Grades 10–12) across Cohort Camp (\"Past Connecting to Future\") and Dance Festival (\"Overcoming Oneself\").",
        },
        {
          title: "Camp Blast 2025: Sunny Land",
          role: "Youth Volunteer",
          timeline: "2025",
          description:
            "Completed 2+ months of curriculum training and directly supervised children throughout a 6-day multidisciplinary camp (Science, Emotion, Culture, Sports), facilitating daily workshops that built teamwork and social awareness.",
        },
      ],
      affiliations: [
        "Ams History-Specialized Cohort",
        "Humans of Hanoi-Amsterdam (HoHA)",
        "High School Help Kit (HSHK)",
        "Le Rythme Concert Series",
        "Camp Blast 2025",
      ],
    },
    blog: {
      badge: "writings & research",
      headlinePart1: "Historical reflections & ",
      headlineHighlight: "essays",
      subhead: "Academic perspectives, historical essays, and independent research briefs",
      posts: [
        {
          title: "Vietnamese History & Culture Through the Lens of Youth",
          category: "Independent Research",
          status: "[Pending: Research paper]",
          imageLabel: "Research documentation: Vietnamese History & Heritage",
        },
        {
          title: "Shattered Memories: Historical Perspective & Character Psychology in Theatre",
          category: "Artistic Essay",
          status: "[Pending: Reflective essay]",
          imageLabel: "Stage production stills and character research",
        },
        {
          title: "Chronological Event Frameworks & Critical History Essay Writing",
          category: "Academic Resource",
          status: "[Pending: Student guide]",
          imageLabel: "History study roadmap & analytical mindmap",
        },
      ],
    },
    testimonials: {
      badge: "community & mentorship",
      headline: "Voices & collaborative reflections",
      subhead: "Reflections from mentors, leadership teammates, and mentee students",
      items: [
        {
          name: "[Pending: Full Name]",
          role: "Academic Advisor / History Faculty Mentor",
          quotePrompt: "Insights and reflections from faculty advisors in the History Department at Hanoi - Amsterdam",
        },
        {
          name: "[Pending: Full Name]",
          role: "Executive Board Peer, High School Help Kit",
          quotePrompt: "Reflections on working alongside Nam Phuong at HSHK and Unboxing Day 2025",
        },
        {
          name: "[Pending: Full Name]",
          role: "Mentee Student, Advisor x Advisee Project",
          quotePrompt: "Testimonial on 1-on-1 tutoring support and preparation for specialized entrance exams",
        },
        {
          name: "[Pending: Full Name]",
          role: "Member, Ams History Cohort / HoHA Club",
          quotePrompt: "Observations on leadership, empathy, and collaborative spirit in school activities",
        },
      ],
    },
    contact: {
      badge: "05 contact & cv",
      headline: "Let's Connect & Create Meaningful Stories",
      subhead:
        "Open to collaborations in community educational initiatives, cultural-historical research, and performing arts.",
      form: {
        greeting: "Hello Nam Phuong, my name is",
        namePlaceholder: "your full name",
        emailConnector: "my email is",
        emailPlaceholder: "your email address",
        regardingConnector: "I would like to connect regarding",
        regardingPlaceholder: "community projects, research, arts...",
        messageLabel: "Your message:",
        messagePlaceholder: "Share your ideas, project goals, or warm notes...",
        submitButton: "Send Message",
        successTitle: "Thank you for reaching out!",
        successMessage: "Nam Phuong will get back to you via email as soon as possible.",
      },
      directCards: {
        emailLabel: "Contact Email",
        emailValue: "dovunamphuong1204@gmail.com",
        locationLabel: "Location",
        locationValue: "Hanoi, Vietnam",
        cvLabel: "Resume / CV",
        cvValue: "NAM PHUONG RESUME.pdf",
      },
    },
    footer: {
      badge: "get in touch",
      headline: "Preserving the past, inspiring the future",
      desc: "Open to collaborations in community educational initiatives, cultural-historical research, and performing arts.",
      ctaButton: "Send Message",
      emailLabel: "Contact Email",
      locationLabel: "Location",
      locationSub: "Hanoi - Amsterdam High School for the Gifted",
      cvLabel: "Resume / CV",
      socialLabel: "Social Media",
      socialValue: "[Pending: Facebook / LinkedIn]",
      quote: "Preserving the past, inspiring the future.",
    },
  },
};
