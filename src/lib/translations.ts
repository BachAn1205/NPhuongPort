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
      reflectionPrompt: string;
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
      reflectionPrompt: string;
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
      pullQuoteBadge: "Trích dẫn nổi bật / Góc nhìn cá nhân",
      pullQuoteText: "[Đang đợi thông tin: Một thói quen nhỏ hoặc góc nhìn cá nhân phản ánh con người thật]",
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
      tabHshk: "High School Help Kit",
      tabAdvisor: "Advisor x Advisee",
      hshk: {
        title: "High School Help Kit (HSHK)",
        subtitle: "Tổ chức phi lợi nhuận về giáo dục dành cho học sinh THCS & THPT toàn quốc",
        role: "Trưởng ban Diễn giả / Head of Academic Department",
        timeline: "2024 – Hiện tại",
        overview:
          "Tổ chức phi lợi nhuận về giáo dục dành cho học sinh THCS và THPT trên toàn quốc, đồng hành và hỗ trợ học sinh qua các kỳ thi tuyển sinh và định hướng tương lai.",
        metrics: [
          { value: "70.000+", label: "người theo dõi trên mạng xã hội" },
          { value: "14", label: "nhóm học tập chuyên biệt ôn thi" },
          { value: "600+", label: "học sinh & phụ huynh tại Unboxing Day 2025" },
          { value: "100+", label: "tài liệu, đề thi & bài viết xuất bản" },
        ],
        responsibilities: [
          "Lãnh đạo và quản lý nhân sự: Điều hành toàn bộ hoạt động tuyển dụng, đào tạo và gắn kết đội ngũ thành viên của tổ chức.",
          "Đồng tổ chức sự kiện 'Unboxing Day 2025': Sự kiện offline lớn nhất trong năm của HSHK với quy mô 600+ người tham dự; phụ trách điều phối nhân sự vận hành, quản lý tình nguyện viên và hỗ trợ trải nghiệm của người tham dự.",
          "Quản lý vận hành cộng đồng: Điều phối hoạt động của 14 nhóm học tập, đảm bảo môi trường học tập tích cực, an toàn và hiệu quả cho hàng nghìn học sinh.",
        ],
        reflectionPrompt:
          "Việc quản lý một đội ngũ trẻ và phục vụ cộng đồng 70k+ học sinh dạy bạn điều gì về lãnh đạo? Bài học lớn nhất là gì?",
        imageLabel: "Dự án High School Help Kit (HSHK) / Unboxing Day 2025",
      },
      advisor: {
        title: "Dự án Advisor x Advisee 2025",
        subtitle: "Chương trình gia sư & cố vấn học tập môn Lịch sử và Ngữ văn chuyên",
        role: "Gia sư trực tiếp & Cố vấn môn Lịch sử và Ngữ văn / Tutor & Mentor",
        timeline: "2025",
        overview:
          "Chương trình đồng hành, hỗ trợ học sinh lớp 9 ôn thi vào lớp 10 chuyên Lịch sử và Ngữ văn tại các trường THPT chuyên trên địa bàn Hà Nội.",
        metrics: [
          { value: "1-kèm-1", label: "cố vấn & định hướng cá nhân hóa" },
          { value: "100%", label: "tận tâm bám sát tiến độ học tập" },
          { value: "Lịch sử & Ngữ văn", label: "chuẩn đầu ra tuyển sinh lớp 10 chuyên" },
        ],
        responsibilities: [
          "Hỗ trợ học sinh lớp 9 ôn thi vào lớp 10 chuyên Lịch sử và Ngữ văn tại các trường THPT chuyên Hà Nội.",
          "Xây dựng lộ trình học tập cá nhân hóa, phương pháp ghi nhớ dòng sự kiện, phân tích tác phẩm và kỹ năng viết luận Lịch sử – Ngữ văn.",
          "Giúp học sinh rèn luyện tư duy phản biện, làm quen cấu trúc đề thi và đạt kết quả tốt trong kỳ thi tuyển sinh.",
        ],
        reflectionPrompt:
          "Chia sẻ cảm nhận khi từ một thí sinh đi thi trở thành người hướng dẫn, áp lực thi cử và sự đồng hành cùng các em học sinh lớp 9.",
        imageLabel: "Dự án Advisor x Advisee 2025 / Hoạt động giảng dạy & cố vấn",
      },
    },
    services: {
      badge: "03 nghệ thuật & văn hóa",
      headlinePart1: "Kể chuyện qua ",
      headlineHighlight: "Nghệ thuật & Âm nhạc",
      subhead: "Kết hợp lăng kính lịch sử với nhạc kịch, nghệ thuật biểu diễn và piano cổ điển",
      works: [
        {
          id: "gala25",
          title: "Nhạc kịch GALA'25: \"Hồi Ức Vỡ\"",
          role: "Nữ diễn viên chính / Lead Actress – Clara",
          timeline: "2025",
          imageLabel: "Hình ảnh biểu diễn Nhạc kịch GALA'25: Hồi Ức Vỡ (Vai Clara)",
          videoUrl: "https://youtu.be/yywH1HC79N4",
          tags: ["Nhạc kịch", "Nữ chính", "1.000+ Khán giả", "Chuyên Ams"],
          details: [
            "Vở nhạc kịch thường niên quy mô lớn của học sinh trường THPT Chuyên Hà Nội - Amsterdam.",
            "Hóa thân vào nhân vật chính Clara, thể hiện trọn vẹn diễn biến tâm lý phức tạp qua lời thoại, diễn xuất hình thể và giọng hát trực tiếp trước hơn 1.000 khán giả.",
            "Phối hợp cùng dàn diễn viên, ban nhạc và đội ngũ sản xuất trong suốt nhiều tháng tập luyện cường độ cao.",
          ],
          reflectionPrompt:
            "2–3 câu reflection về trải nghiệm hóa thân vào nhân vật Clara, cách nghệ thuật sân khấu giúp bạn thấu hiểu tâm lý con người và kết nối với khán giả.",
        },
        {
          id: "hanoi-culture",
          title: "Dự án Video Khám phá Văn hóa Hà Nội",
          role: "Người sáng tạo nội dung & Dẫn chuyện / Creator & Narrator",
          timeline: "2024 – 2025",
          imageLabel: "Hình ảnh Dự án Video Khám phá Văn hóa Hà Nội / Dẫn hiện trường",
          videoUrl: "https://youtu.be/hoIXMMMH9ZY",
          tags: ["Video Content", "Khám phá Văn hóa", "Di sản Hà Nội", "Kể chuyện"],
          details: [
            "Chuỗi video ngắn khám phá các địa điểm lịch sử, làng nghề truyền thống và nét đẹp văn hóa đặc trưng của Hà Nội (phố cổ, di tích lịch sử, không gian văn hóa cộng đồng).",
            "Tự nghiên cứu tư liệu lịch sử, viết kịch bản, trực tiếp dẫn hiện trường và tham gia biên tập video.",
            "Mục tiêu: Lan tỏa tình yêu lịch sử – văn hóa Hà Nội đến thế hệ trẻ bằng ngôn ngữ trực quan, hiện đại.",
          ],
        },
        {
          id: "historical-stage",
          title: "Tái hiện Lịch sử trên Sân khấu Học đường",
          role: "Diễn viên & Cố vấn Lịch sử / Actor & Historical Advisor",
          timeline: "2024 – 2025",
          imageLabel: "Hình ảnh Tái hiện Lịch sử trên Sân khấu Học đường Chuyên Sử Ams",
          videoUrl: "https://youtu.be/7mF4z7d4e7Q",
          tags: ["Kịch Lịch sử", "Diễn xuất", "Cố vấn Tư liệu", "Sử Ams"],
          details: [
            "Các tiểu phẩm, hoạt cảnh lịch sử trong khuôn khổ các chương trình học tập và hoạt động ngoại khóa của khối Chuyên Sử trường Ams.",
            "Đóng góp vào việc thẩm định độ chính xác của trang phục, bối cảnh và lời thoại lịch sử.",
            "Tham gia diễn xuất để 'thổi hồn' và truyền tải cảm xúc chân thực vào các nhân vật lịch sử.",
          ],
        },
        {
          id: "classical-piano",
          title: "Nghệ thuật Piano Cổ điển – 12+ năm gắn bó",
          role: "Nghệ sĩ Piano / Classical Pianist",
          timeline: "2013 – Hiện tại",
          imageLabel: "Hình ảnh Biểu diễn Piano Cổ điển tại Le Rythme Concert",
          tags: ["Nhạc Cổ điển", "12+ Năm rèn luyện", "Le Rythme Concert", "Hòa nhạc"],
          details: [
            "Học và rèn luyện piano cổ điển liên tục trong hơn 12 năm.",
            "Biểu diễn định kỳ tại các chương trình hòa nhạc thường niên của Le Rythme Concert (2018, 2020, 2023).",
            "Đạt huy chương / chứng nhận biểu diễn xuất sắc tại các kỳ hòa nhạc.",
          ],
          reflectionPrompt:
            "2–3 câu reflection về việc 12+ năm học piano cổ điển rèn luyện tính kiên trì, kỷ luật và cách tư duy âm nhạc ảnh hưởng đến khả năng cảm thụ lịch sử và văn hóa.",
        },
      ],
    },
    stats: {
      badge: "thành tích học thuật xuất sắc",
      headline: "Tinh thần kỷ luật, sự tò mò trí tuệ & khả năng lãnh đạo",
      bgLabel: "Hình ảnh trường THPT Chuyên Hà Nội - Amsterdam / Không gian học tập",
      stat1: { value: "9.6 / 10", label: "GPA Học kỳ I Lớp 11 (GPA Lớp 10: 9.4)" },
      stat2: { value: "7.5", label: "Chứng chỉ IELTS Academic Overall" },
      stat3: { value: "2027", label: "Khối Chuyên Sử • THPT Chuyên Hà Nội - Amsterdam" },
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
      honorsList: [
        {
          title: "Giải Nhất Kỳ thi HSG Lịch sử cấp Thành phố Hà Nội",
          category: "Lớp 9 • Sở Giáo dục & Đào tạo Hà Nội",
          year: "2023 – 2024",
        },
        {
          title: "Giải Ba Kỳ thi HSG Lịch sử cấp Thành phố Hà Nội (Thi vượt cấp)",
          category: "Lớp 11 • Kỳ thi HSG cấp Thành phố",
          year: "2025 – 2026",
        },
        {
          title: "Á khoa Kỳ thi vào 10 Chuyên Lịch sử Trường THPT Chuyên Hà Nội - Amsterdam",
          category: "Kỳ thi Tuyển sinh vào lớp 10 Chuyên",
          year: "2024",
        },
        {
          title: "Học bổng Khuyến khích Học tập Chuyên Ams",
          category: "Học tập xuất sắc toàn diện",
          year: "Các kỳ học",
        },
        {
          title: "Huy chương & Chứng nhận Hòa nhạc Piano Le Rythme",
          category: "Biểu diễn độc tấu & hòa tấu Piano Cổ điển",
          year: "2018, 2020, 2023",
        },
      ],
      leadershipList: [
        {
          title: "HoHA – Humans of Hanoi-Amsterdam",
          role: "Trưởng ban Nhân sự / Head of Human Resources",
          timeline: "2025 – Hiện tại",
          description:
            "CLB nhiếp ảnh và nghệ thuật kể chuyện con người trường Ams. Lãnh đạo hoạt động tuyển dụng, đào tạo và gắn kết đội ngũ thành viên.",
        },
        {
          title: "Khối Chuyên Sử – THPT Chuyên Hà Nội - Amsterdam",
          role: "Phó Khối trưởng / Vice Head of Cohort",
          timeline: "2024 – Hiện tại",
          description:
            "Đại diện và điều phối các hoạt động của học sinh chuyên Sử toàn trường; kết nối các thế hệ học sinh chuyên Sử qua các hoạt động truyền thống, học thuật và giao lưu.",
        },
        {
          title: "Camp Blast 2025",
          role: "Tình nguyện viên / Camp Counselor",
          timeline: "2025",
          description:
            "Trại hè thanh thiếu niên; hướng dẫn và hỗ trợ các em trại viên trong các hoạt động rèn luyện kỹ năng mềm, làm việc nhóm và phát triển bản thân.",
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
        cvValue: "[Đang đợi thông tin: Link to Resume]",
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
      pullQuoteBadge: "Pull Quote / Personal Insight",
      pullQuoteText: "[Pending: A personal habit or perspective reflecting your authentic self]",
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
      tabHshk: "High School Help Kit",
      tabAdvisor: "Advisor x Advisee",
      hshk: {
        title: "High School Help Kit (HSHK)",
        subtitle: "Nationwide educational non-profit organization for middle & high school students",
        role: "Head of Academic Department",
        timeline: "2024 – Present",
        overview:
          "Nationwide educational non-profit supporting secondary and high school students across Vietnam through entrance examinations and personal growth guidance.",
        metrics: [
          { value: "70,000+", label: "social media followers" },
          { value: "14", label: "dedicated subject study groups" },
          { value: "600+", label: "attendees at Unboxing Day 2025" },
          { value: "100+", label: "published guides, mock exams & articles" },
        ],
        responsibilities: [
          "Human Resources Leadership: Supervised recruitment, onboarding, training, and team culture for all organizational departments.",
          "Co-organized 'Unboxing Day 2025': HSHK's largest annual offline conference welcoming 600+ students and parents; coordinated operational staff and volunteer experience.",
          "Community Operations: Managed 14 specialized study groups, fostering a safe, encouraging, and productive academic environment for thousands of learners.",
        ],
        reflectionPrompt:
          "What did leading a youth team and serving a 70k+ community teach you about leadership? What was your most defining lesson?",
        imageLabel: "High School Help Kit (HSHK) / Unboxing Day 2025",
      },
      advisor: {
        title: "Advisor x Advisee Project 2025",
        subtitle: "Mentorship & tutoring program for specialized History & Literature entrance exams",
        role: "History & Literature Tutor & Mentor",
        timeline: "2025",
        overview:
          "Mentorship initiative supporting 9th-grade students preparing for competitive 10th-grade specialized History & Literature entrance examinations in Hanoi.",
        metrics: [
          { value: "1-on-1", label: "personalized mentorship & guidance" },
          { value: "100%", label: "dedicated milestone tracking" },
          { value: "History & Lit", label: "specialized 10th grade exam standards" },
        ],
        responsibilities: [
          "Directly tutored 9th graders preparing for specialized History & Literature entrance exams across Hanoi.",
          "Formulated individualized study roadmaps, chronological timeline memory techniques, literary analysis, and essay-writing strategies.",
          "Cultivated critical thinking and analytical frameworks, helping students achieve admission into top specialized schools.",
        ],
        reflectionPrompt:
          "Reflect on transitioning from a student examinee to a mentor, handling exam pressure, and walking alongside younger peers.",
        imageLabel: "Advisor x Advisee Project 2025 / Tutoring & Mentorship",
      },
    },
    services: {
      badge: "03 artistic & cultural works",
      headlinePart1: "Storytelling through ",
      headlineHighlight: "art & music",
      subhead: "Bridging historical narratives with musical theatre, performance art, and classical piano",
      works: [
        {
          id: "gala25",
          title: "Musical Theatre GALA'25: \"Shattered Memories\" (Hồi Ức Vỡ)",
          role: "Lead Actress – Clara",
          timeline: "2025",
          imageLabel: "Musical Theatre GALA'25: Shattered Memories (Role: Clara)",
          videoUrl: "https://youtu.be/yywH1HC79N4",
          tags: ["Musical Theatre", "Lead Actress", "1,000+ Audience", "Ams Gifted"],
          details: [
            "Major annual musical production staged by students of Hanoi - Amsterdam High School for the Gifted.",
            "Portrayed the lead character Clara, conveying complex psychological arcs through dialogue, bodily expression, and live vocal performance before 1,000+ spectators.",
            "Collaborated with cast, live orchestra, and production crews across months of intensive rehearsals.",
          ],
          reflectionPrompt:
            "2–3 reflection sentences on bringing Clara to life, how stage arts foster empathy for human psychology, and building resonance with an audience.",
        },
        {
          id: "hanoi-culture",
          title: "Hanoi Cultural Discovery Video Project",
          role: "Creator & Narrator",
          timeline: "2024 – 2025",
          imageLabel: "Hanoi Cultural Discovery Video Project / On-site Presentation",
          videoUrl: "https://youtu.be/hoIXMMMH9ZY",
          tags: ["Video Content", "Cultural Discovery", "Hanoi Heritage", "Storytelling"],
          details: [
            "Short-form documentary series spotlighting historic landmarks, traditional craft villages, and living cultural spaces in Hanoi.",
            "Independently researched archival records, scripted narratives, hosted on-site field shoots, and contributed to post-production editing.",
            "Mission: Igniting love for Hanoi's heritage among youth through cinematic, relatable, and contemporary visual storytelling.",
          ],
        },
        {
          id: "historical-stage",
          title: "Living History on High School Stage",
          role: "Actor & Historical Advisor",
          timeline: "2024 – 2025",
          imageLabel: "Living History Stage Productions / Ams History Cohort",
          videoUrl: "https://youtu.be/7mF4z7d4e7Q",
          tags: ["Historical Drama", "Stage Acting", "Archival Advisor", "Ams History"],
          details: [
            "Historical theatrical sketches and vignettes staged within academic showcases and extracurricular milestones at Hanoi - Amsterdam.",
            "Advised on historical authenticity of period costumes, sets, and speech cadence.",
            "Breathed emotional resonance and human vulnerability into iconic figures from Vietnam's history.",
          ],
        },
        {
          id: "classical-piano",
          title: "Classical Piano – 12+ Years of Dedication",
          role: "Classical Pianist",
          timeline: "2013 – Present",
          imageLabel: "Classical Piano Performance at Le Rythme Concert Series",
          tags: ["Classical Music", "12+ Years Discipline", "Le Rythme Concert", "Pianist"],
          details: [
            "Trained in classical piano repertoire continuously for over twelve years.",
            "Regular performer at the annual Le Rythme Concert Series (2018, 2020, 2023).",
            "Awarded distinctions and recital medals across concert seasons.",
          ],
          reflectionPrompt:
            "2–3 reflection sentences on how 12+ years of classical piano cultivate perseverance and how musical structure influences your sensitivity to history and cultural expression.",
        },
      ],
    },
    stats: {
      badge: "academic excellence",
      headline: "Commitment to rigor, intellectual curiosity & leadership",
      bgLabel: "Hanoi - Amsterdam High School for the Gifted / Academic Environment",
      stat1: { value: "9.6 / 10", label: "Grade 11 Term 1 GPA (Grade 10 GPA: 9.4)" },
      stat2: { value: "7.5", label: "IELTS Academic Overall" },
      stat3: { value: "2027", label: "History Major • Hanoi - Amsterdam High School" },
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
      honorsList: [
        {
          title: "First Prize, Hanoi City History Student Academic Olympiad",
          category: "Grade 9 • Hanoi Department of Education & Training",
          year: "2023 – 2024",
        },
        {
          title: "Third Prize, Hanoi City History Olympiad (Accelerated Participation)",
          category: "Grade 11 • Citywide Academic Competition",
          year: "2025 – 2026",
        },
        {
          title: "Salutatorian (Ranked 2nd overall), History-Specialized Entrance Exam, Hanoi - Amsterdam High School",
          category: "Grade 10 Specialized Entrance Examination",
          year: "2024",
        },
        {
          title: "Merit Academic Scholarship, Hanoi - Amsterdam High School",
          category: "Academic Merit Distinction",
          year: "Academic Semesters",
        },
        {
          title: "Distinction Medal, Le Rythme Classical Piano Concert Series",
          category: "Solo & Ensemble Classical Repertoire",
          year: "2018, 2020, 2023",
        },
      ],
      leadershipList: [
        {
          title: "HoHA – Humans of Hanoi-Amsterdam",
          role: "Head of Human Resources",
          timeline: "2025 – Present",
          description:
            "Human storytelling and photography club of Hanoi - Amsterdam. Leading member recruitment, leadership development, and team engagement.",
        },
        {
          title: "History-Specialized Cohort, Hanoi - Amsterdam High School",
          role: "Vice Head of Cohort",
          timeline: "2024 – Present",
          description:
            "Representing and coordinating activities for all history-specialized students; connecting cohorts through tradition, academic forums, and community events.",
        },
        {
          title: "Camp Blast 2025",
          role: "Camp Counselor",
          timeline: "2025",
          description:
            "Youth summer leadership camp; guided campers through team-building exercises, communication workshops, and self-discovery journeys.",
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
        cvValue: "[Pending: Link to Resume]",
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
