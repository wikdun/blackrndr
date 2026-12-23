/* ==========================================================================
   BLACK RNDR PORTFOLIO WEBSITE - APPLICATION CONTROLLER (ZERO DEPENDENCIES)
   ========================================================================== */

(() => {
  "use strict";

  const WHATSAPP_PHONE = "6283174998565";
  const STUDIO_EMAIL = "blackcompany3d@gmail.com";
  const YOUTUBE_SHOWREEL_ID = "kzJMCAqHCa0";

  /* 1. Curated Whitelisted Non-NDA Portfolio Archive (8 Public Projects) */
  const PROJECTS = [
    {
      id: "villa-cepaka-b",
      title: "Villa Cepaka B",
      year: "2025",
      category: "villa",
      location: "Cepaka, Tabanan, Bali",
      images: [
        "./assets/projects/cepaka-b-01.jpg",
        "./assets/projects/cepaka-b-02.jpg",
        "./assets/projects/cepaka-b-03.jpg",
        "./assets/projects/cepaka-b-04.jpg"
      ],
      videoUrl: "https://drive.google.com/drive/folders/1IPunFe1XlMyNXo4Yiw2twE2mPdNJejv0",
      deliverables: {
        en: "Double-Height Timber Gable Exterior, Kitchen, Living & Upper Suite Package",
        id: "Fasad Atap Pelana Kayu Dua Lantai, Dapur, Ruang Keluarga & Kamar Utama"
      },
      decision: {
        en: "Locked double-height glazing mullions, overhanging tropical planter eaves, and warm timber ceiling soffits across 15 coordinated camera views.",
        id: "Mengunci proporsi kusen kaca dua lantai, tanaman gantung pada tritisan balkon, dan plafon kayu hangat di 15 sudut kamera."
      }
    },
    {
      id: "tony-villa",
      title: "Tony Villa Bali",
      year: "2025",
      category: "villa",
      location: "Bali, Indonesia",
      images: [
        "./assets/projects/tony-villa-01.jpg",
        "./assets/projects/tony-villa-02.jpg",
        "./assets/projects/tony-villa-03.jpg"
      ],
      videoUrl: "https://drive.google.com/drive/folders/1P32piv9P3My5pujQZ_c2fpM03aKaIw7z",
      deliverables: {
        en: "Board-Formed Concrete Twilight Exterior, Daylight Massing Stills & 3D Walkthrough",
        id: "Eksterior Senja Beton Ekspos, Studi Cahaya Siang & Video Walkthrough 3D"
      },
      decision: {
        en: "Balanced raw board-formed concrete planes against warm 2700K recessed interior illumination for both twilight and clear daylight approvals.",
        id: "Menyeimbangkan bidang beton ekspos terhadap pendaran lampu interior 2700K pada suasana senja maupun siang hari."
      }
    },
    {
      id: "christian-villa",
      title: "Christian Villa Bali",
      year: "2025",
      category: "villa",
      location: "Bali, Indonesia",
      images: [
        "./assets/projects/christian-villa-01.jpg",
        "./assets/projects/christian-villa-02.jpg",
        "./assets/projects/christian-villa-03.jpg"
      ],
      videoUrl: "",
      deliverables: {
        en: "Warm Minimalist Courtyard Villa Exterior, Living Pavilion & Material Studies",
        id: "Eksterior Villa Courtyard Minimalis Hangat, Ruang Keluarga & Studi Material"
      },
      decision: {
        en: "Aligned architect, contractor, and owner on natural limestone plaster, warm timber joinery, and tropical courtyard daylighting before fit-out.",
        id: "Menyelaraskan arsitek, kontraktor, dan pemilik pada tekstur batu alam, kayu hangat, dan pencahayaan alami courtyard sebelum pengerjaan interior."
      }
    },
    {
      id: "sekaca-villa",
      title: "Sekaca Villa Bali",
      year: "2025",
      category: "villa",
      location: "Bali, Indonesia",
      images: [
        "./assets/projects/sekaca-villa-01.jpg"
      ],
      videoUrl: "",
      deliverables: {
        en: "Open-Plan Tropical Living Room, Custom Teak Soffits & Honed Limestone Stills",
        id: "Ruang Keluarga Tropis Terbuka, Plafon Kayu Jati & Lantai Limestone 4K"
      },
      decision: {
        en: "Validated full-room teak soffit warmth, matte limestone reflection, and cross-ventilation sightlines prior to material procurement.",
        id: "Memvalidasi warna plafon jati, pantulan batu kapur matte, dan bukaan sirkulasi udara silang di skala penuh sebelum belanja material."
      }
    },
    {
      id: "guest-house-dalung",
      title: "Guest House Dalung",
      year: "2026",
      category: "hospitality",
      location: "Dalung, Badung, Bali",
      images: [
        "./assets/projects/dalung-01.jpg",
        "./assets/projects/dalung-02.jpg",
        "./assets/projects/dalung-03.jpg"
      ],
      videoUrl: "https://drive.google.com/drive/folders/17wbeoyNkaYhcfGtJzZBy0eoazoPSBBds",
      deliverables: {
        en: "Riverfront Boutique Exterior, Rattan Suite Interiors & 3D Walkthrough Video",
        id: "Eksterior Guest House Tepi Sungai, Interior Kamar Rotan & Video Walkthrough 3D"
      },
      decision: {
        en: "Aligned multi-bay balcony proportions, custom rattan millwork, and pool terrace circulation for boutique hospitality pre-leasing.",
        id: "Memastikan proporsi deretan balkon, detail furnitur rotan, dan sirkulasi teras kolam renang untuk kebutuhan pemasaran hospitality."
      }
    },
    {
      id: "dari-rahime-cube",
      title: "Dari: Rahime Cube",
      year: "2025",
      category: "hospitality",
      location: "Bali / Tulum Design Series",
      images: [
        "./assets/projects/rahime-cube-01.jpg",
        "./assets/projects/rahime-cube-02.jpg",
        "./assets/projects/rahime-cube-03.jpg",
        "./assets/projects/rahime-cube-04.jpg"
      ],
      videoUrl: "https://drive.google.com/drive/folders/1lPYdxWn61vwdHKYCyvpwFT-jylM-5JHh",
      deliverables: {
        en: "4m Archway Courtyard (Day & Night), Skylight Bathroom, Suite Stills & Walkthrough",
        id: "Courtyard Lengkung 4m (Siang & Malam), Kamar Mandi Skylight, Kamar Tidur & Video"
      },
      decision: {
        en: "Tested identical camera geometry across harsh tropical noon and 2700K architectural night lighting around the signature semicircular archway.",
        id: "Menguji geometri bukaan lengkung 4 meter pada terik matahari siang serta pencahayaan malam 2700K dari titik kamera yang sama."
      }
    },
    {
      id: "unit-a-kerobokan",
      title: "Unit A: Kerobokan Courtyard Residence",
      year: "2026",
      category: "villa",
      location: "Kerobokan, Badung, Bali",
      images: [
        "./assets/projects/kerobokan-01.jpg",
        "./assets/projects/kerobokan-02.jpg",
        "./assets/projects/kerobokan-03.jpg"
      ],
      videoUrl: "",
      deliverables: {
        en: "Contemporary Balinese Residence Exterior, Carved Stone Gate & Streetscape Stills",
        id: "Eksterior Hunian Bali Kontemporer, Gerbang Batu Ukir & Tampak Jalan Siang Hari"
      },
      decision: {
        en: "Verified street-facing angkul-angkul gate proportions, natural paras stone relief, and roofline pitch directly from SketchUp working files.",
        id: "Memvalidasi proporsi gerbang angkul-angkul, detail batu paras, dan kemiringan atap langsung dari model kerja SketchUp."
      }
    },
    {
      id: "sako-masterplan",
      title: "Sako Residence / ParkLane Royal Estate",
      year: "2025",
      category: "masterplan",
      location: "Palembang, South Sumatra",
      images: [
        "./assets/projects/sako-masterplan-01.jpg",
        "./assets/projects/sako-masterplan-02.jpg",
        "./assets/projects/sako-masterplan-03.jpg",
        "./assets/projects/sako-masterplan-04.jpg"
      ],
      videoUrl: "",
      deliverables: {
        en: "Bird's-Eye Residential Estate Masterplan, Main Boulevard Gate, Type 68 & 108 Units",
        id: "Masterplan Udara Kawasan Hunian, Gerbang Utama Boulevard, Unit Tipe 68 & 108"
      },
      decision: {
        en: "Mapped estate-wide road hierarchy, green pocket distribution, main gate arrival, and unit facade typologies into one sales package.",
        id: "Memetakan hierarki jalan kawasan, ruang terbuka hijau, gerbang utama, dan variasi tipe rumah dalam satu paket pemasaran developer."
      }
    }
  ];

  /* 2. Before / After Comparison Studies */
  const COMPARE_STUDIES = {
    wireframe: {
      beforeSrc: "./assets/projects/compare-cepaka-wireframe.jpg",
      afterSrc: "./assets/projects/compare-cepaka-final.jpg",
      en: {
        btn: "01 / CLAY & WIREFRAME STUDY",
        beforeBadge: "BEFORE // 3D MASSING & WIREFRAME",
        afterBadge: "AFTER // 4-POINT QC FINAL RENDER",
        caption: "STUDY: VILLA CEPAKA B, TABANAN // DOUBLE-HEIGHT TIMBER GABLE FACADE"
      },
      id: {
        btn: "01 / STUDI MASSA 3D & WIREFRAME",
        beforeBadge: "SEBELUM // MODEL 3D & WIREFRAME",
        afterBadge: "SESUDAH // RENDER FINAL LULUS 4-POINT QC",
        caption: "STUDI: VILLA CEPAKA B, TABANAN // FASAD ATAP PELANA KAYU DUA LANTAI"
      }
    },
    lighting: {
      beforeSrc: "./assets/projects/rahime-cube-01.jpg",
      afterSrc: "./assets/projects/rahime-cube-02.jpg",
      en: {
        btn: "02 / DAYLIGHT VS 2700K DUSK",
        beforeBadge: "DAYLIGHT // TROPICAL SOLAR AZIMUTH",
        afterBadge: "DUSK // 2700K ARCHITECTURAL LIGHTING",
        caption: "STUDY: DARI RAHIME CUBE // SAME-CAMERA DAYLIGHT TO NIGHT CALIBRATION"
      },
      id: {
        btn: "02 / SIANG VS MALAM 2700K",
        beforeBadge: "SIANG // MATAHARI TROPIS ALAMI",
        afterBadge: "MALAM // KALIBRASI LAMPU 2700K",
        caption: "STUDI: DARI RAHIME CUBE // KALIBRASI SIANG KE MALAM DARI KAMERA SAMA"
      }
    }
  };

  /* 3. Bilingual Copy Dictionary (EN + Anti-Translationese ID, Zero Em-Dash, Zero Pricing Anchors) */
  const COPY = {
    en: {
      meta: {
        title: "BLACK RNDR | Architectural 3D Visualization Partner in Bali",
        description: "Selected 2025/2026 architectural stills, 4K walkthrough films, and CAD-accurate visualization studies produced in Bali for contractors, architects, and developers worldwide."
      },
      nav: {
        sublabel: "ARCHITECTURAL 3D STUDIO // BALI",
        work: "Selected Works",
        accuracy: "CAD Accuracy",
        pillars: "Why Partner",
        services: "Services & SLA",
        process: "Process & QC",
        faq: "FAQ",
        cta: "Start a Brief"
      },
      hero: {
        overline: "00 / EXTERNAL 3D VISUALIZATION PARTNER // BALI & WORLDWIDE",
        serifHeadline: "Architectural Clarity, Rendered True to Your Drawings.",
        subLead: "Built for contractors, architecture studios, and boutique developers.",
        subBody: "Selected 2025/2026 architectural stills, 4K walkthrough films, and CAD-accurate visualization studies produced in Bali for contractors, architects, and developers worldwide.",
        primaryCta: "Inquire via Brief",
        secondaryCta: "Watch Showreel",
        showreelCaption: "Official Studio Showreel (3D Archviz, Walkthroughs & Commercial Motion)",
        kpis: [
          { value: "90+", label: "2025/2026 Archived Projects" },
          { value: "7+ Yrs", label: "3D Visualization Experience" },
          { value: "4-Point", label: "Mandatory Visual QC Gate" },
          { value: "3x", label: "Included Minor Revisions" }
        ]
      },
      work: {
        overline: "01 / VERIFIED STUDIO ARCHIVE (2025/2026)",
        titleLead: "Selected Architectural",
        titleAccent: "& Commercial Works",
        intro: "Whitelisted non-NDA projects delivered for contractors, design-build firms, architects, and hospitality developers across Bali, Indonesia, and international markets.",
        filters: {
          all: "All Works",
          villa: "Villa & Residential",
          hospitality: "Hospitality & Resort",
          commercial: "Commercial",
          masterplan: "Masterplan"
        },
        qcBadge: "4-Point QC Verified",
        viewCase: "Inspect Project",
        watchVideo: "Watch Walkthrough Video",
        requestSimilar: "Brief a Similar Scope",
        modalSpecs: "PROJECT METADATA",
        modalLocation: "Location",
        modalYear: "Year",
        modalCategory: "Typology",
        modalDeliverables: "Deliverables",
        modalDecisionLabel: "KEY ARCHITECTURAL FOCUS"
      },
      accuracy: {
        overline: "02 / CAD-TO-RENDER WORKFLOW PROOF",
        titleLead: "100% True to Your Drawings,",
        titleAccent: "Calibrated for Tropical Light",
        intro: "Drag the comparison handle to inspect how raw architectural massing and wireframe geometry translate into physically accurate lighting, water depth, and honest surface textures.",
        beforeBadge: "BEFORE // 3D MASSING & WIREFRAME",
        afterBadge: "AFTER // 4-POINT QC FINAL RENDER",
        sliderAria: "Compare raw architectural geometry against final photorealistic render",
        callouts: [
          {
            code: "+0.00 FFL // GEOMETRY",
            title: "Exact Floor Levels & Proportions",
            body: "Roof overhangs, window mullions, and stair risers follow your DWG elevations and SketchUp model to the millimeter."
          },
          {
            code: "2700K // EXPOSURE",
            title: "Balanced Tropical Sun & Interior Glow",
            body: "Natural solar azimuth paired with warm interior lighting, keeping courtyard views crisp without blown-out glass."
          },
          {
            code: "PBR // MATERIALITY",
            title: "Honest Stone, Timber & Foliage",
            body: "Calibrated limestone roughness, natural teak grain, realistic pool refraction, and layered tropical planting."
          }
        ]
      },
      pillars: {
        overline: "03 / BUILT FOR ACTIVE PROJECT TEAMS",
        titleLead: "Reliable Visualization Capacity",
        titleAccent: "Without Adding Fixed Studio Overhead",
        intro: "Good visuals do more than look attractive. They align owners, protect construction schedules, and keep your design team focused on billable architecture.",
        items: [
          {
            index: "01",
            audience: "CONTRACTORS & DESIGN-BUILD",
            title: "Lock Owner Sign-Off Before Site Work",
            body: "Test 2700K evening lighting, teak soffit junctions, and Bali stone textures in 3D before SPK. Owners approve materials faster and stop reopening decisions mid-build.",
            proof: "OUTCOME // PREVENTS MID-BUILD MATERIAL REWORK"
          },
          {
            index: "02",
            audience: "ARCHITECTURE & INTERIOR STUDIOS",
            title: "Absorb Multi-View Presentation Deadlines",
            body: "When your internal renderer is booked or tender dates overlap, our team steps into your file workflow and keeps lighting, geometry, and camera framing consistent across every view.",
            proof: "OUTCOME // SEAMLESS SKETCHUP, REVIT & DWG HANDOFF"
          },
          {
            index: "03",
            audience: "BOUTIQUE PROPERTY DEVELOPERS",
            title: "Launch Off-Plan Pre-Sales With Clarity",
            body: "Turn approved DWG drawings into investor-ready hero stills, aerial site views, and 4K villa walkthroughs that make unbuilt layouts immediately clear to international buyers.",
            proof: "OUTCOME // 16:9 DECKS + 9:16 REELS FROM ONE SCENE"
          },
          {
            index: "04",
            audience: "OVERSEAS & WHITE-LABEL PARTNERS",
            title: "Confidential White-Label Overflow",
            body: "Operate with us under strict NDA. You keep full ownership of the client relationship while we deliver structured clay previews, clean revisions, and final 4K plates on schedule.",
            proof: "OUTCOME // 100% UNWATERMARKED NDA PROTECTION"
          }
        ]
      },
      services: {
        overline: "04 / SERVICE SCOPES & TURNAROUND SLA",
        titleLead: "Structured Production Scopes",
        titleAccent: "With Predictable Delivery Windows",
        intro: "Every scope starts with a technical file check so turnaround dates and revision gates stay realistic from day one.",
        selectScope: "Select in Brief",
        cards: [
          {
            code: "SCOPE 01 // STILLS",
            title: "Exterior & Interior Still Renders",
            sla: "5-10 Working Days",
            specs: ["10 to 20 High-Res Views (Full HD / 4K)", "Daylight, Golden Hour & 2700K Dusk Moods", "Human 1.6m Eye-Level & Architectural Framing"],
            delivIndex: 0
          },
          {
            code: "SCOPE 02 // MOTION",
            title: "3D Walkthrough & Pre-Sales Animation",
            sla: "14-20 Working Days",
            specs: ["30s to 120s Smooth 4K Camera Sequences", "16:9 Presentation Master + 9:16 Vertical Cut", "Bundled with 10 to 20 Coordinated Still Renders"],
            delivIndex: 1
          },
          {
            code: "SCOPE 03 // ESTATE",
            title: "Masterplan, Aerial & 360 Panorama",
            sla: "14-21 Working Days",
            specs: ["Bird's-Eye Site Context & Topography", "3D Architectural Floorplans & Unit Types", "Interactive 360 Panorama Views for Investors"],
            delivIndex: 3
          },
          {
            code: "SCOPE 04 // RETAINER",
            title: "Monthly Studio Overflow Partner",
            sla: "Weekly Milestone Drops",
            specs: ["Dedicated Recurring Production Queue", "Calibrated to Your Studio LUT & Standards", "Strict White-Label NDA with Zero Fixed Overhead"],
            delivIndex: 4
          }
        ],
        guardrail: "STUDIO COMMERCIAL STANDARD // Up to 3 minor revision rounds included per scope | Full usage rights transfer upon final settlement | Strict NDA confidentiality | Working files archived securely for 90 days | Schedule confirmed after 24-hour file check."
      },
      process: {
        overline: "05 / PRODUCTION PIPELINE & QUALITY GATE",
        titleLead: "Four Controlled Stages,",
        titleAccent: "Zero Last-Minute Surprises",
        intro: "No frame reaches your client or investor deck until it clears our internal 4-Point Visual Quality Control inspection.",
        steps: [
          {
            num: "01",
            title: "File & Scope Check",
            body: "Send your SketchUp/Revit model or DWG drawings, moodboard, and view list. We verify file readiness and confirm schedule windows within 24 hours.",
            gate: "GATE 01 // 24H TECHNICAL AUDIT"
          },
          {
            num: "02",
            title: "3D Massing & Camera Lock",
            body: "We assemble the architectural scene and share draft camera angles (1.6m eye-level and aerials) so you approve framing before shader work.",
            gate: "GATE 02 // GEOMETRY & FRAMING SIGN-OFF"
          },
          {
            num: "03",
            title: "Lighting, Materials & 3x Review",
            body: "We calibrate sun direction, interior Kelvin temperatures, and surface textures, refining details through up to 3 structured minor revision rounds.",
            gate: "GATE 03 // UP TO 3X MINOR REVISIONS"
          },
          {
            num: "04",
            title: "4-Point QC & Final 4K Delivery",
            body: "After passing Project Lead quality inspection, final high-resolution stills and 4K video masters are delivered in an organized Google Drive archive.",
            gate: "GATE 04 // 4K DRIVE RELEASE + 90D ARCHIVE"
          }
        ],
        qcTitle: "Mandatory 4-Point Visual QC Checklist",
        qcSub: "Verified by our Project Lead before every client release:",
        qcItems: [
          { tag: "01", title: "Lighting & Exposure Balance" },
          { tag: "02", title: "Honest PBR Materials & Bali Foliage" },
          { tag: "03", title: "1.6m Eye-Level & 2-Point Verticals" },
          { tag: "04", title: "100% CAD & Revision Alignment" }
        ]
      },
      faq: {
        overline: "06 / B2B PARTNER FAQ",
        titleLead: "Practical Answers for",
        titleAccent: "Project Managers & Principals",
        items: [
          {
            q: "What files do we need to share to start a scope check?",
            a: "Ideally a 3D model (.skp, .rvt, .fbx, or .3ds) or 2D AutoCAD/PDF architectural drawings (plans, elevations, sections), plus a basic material reference board and target camera count. If you only have 2D CAD drawings, our team can handle full 3D architectural modeling as part of the scope."
          },
          {
            q: "How do you scope timelines for new projects?",
            a: "Turnaround scales by building footprint and view count: typically 5 to 10 working days for still render sets, and 14 to 20 working days for combined still and 4K walkthrough scopes. Share your model or drawings for an exact schedule check."
          },
          {
            q: "How do revisions work without derailing our presentation deadline?",
            a: "Every standard scope includes up to 3 rounds of minor revisions covering material tweaks, lighting mood, foliage, and furniture styling. Because we lock camera angles and 3D geometry early in Step 02, late structural surprises are avoided."
          },
          {
            q: "Can BLACK RNDR operate white-label under NDA for our firm?",
            a: "Yes. Many of our partners are contractors, design-build studios, and overseas architecture practices. We sign strict NDAs, deliver unwatermarked master files for your client decks, and never publish NDA projects on our website or social channels."
          },
          {
            q: "Who owns the usage rights, and how long do you store working files?",
            a: "Full commercial and presentation rights transfer to you upon final settlement. We keep a secure backup of all working scenes on our studio servers for 90 days after delivery in case your team needs post-presentation adjustments."
          },
          {
            q: "Can we book recurring monthly capacity instead of scoping project by project?",
            a: "Yes. Our Monthly Studio Overflow Partner arrangement reserves dedicated weekly rendering allocation matched to your studio lighting and color standards, without the fixed overhead of full-time in-house 3D hires."
          }
        ]
      },
      brief: {
        overline: "07 / START A PROJECT BRIEF",
        titleLead: "Send Your Model or Drawings",
        titleAccent: "For a 24-Hour Scope Check",
        intro: "Configure your project parameters below to open a structured brief directly on WhatsApp or Email with our Denpasar studio team.",
        fields: {
          name: "Your Name & Studio / Company",
          namePlaceholder: "e.g. Alex Mercer / Studio Kuta",
          role: "Your Role",
          roles: [
            "Contractor / Design-Build",
            "Architecture / Interior Studio",
            "Boutique Property Developer",
            "Overseas White-Label Partner",
            "Property Owner / Investor"
          ],
          projectType: "Project Typology",
          projectTypes: [
            "Villa & Residential",
            "Hospitality & Resort",
            "Commercial & Public",
            "Masterplan / Multi-Unit Estate"
          ],
          fileStatus: "Current File Readiness",
          fileStatuses: [
            "3D Model Ready (.skp / .rvt / .fbx)",
            "2D CAD / PDF Drawings Ready",
            "Concept Sketches & Moodboard Only"
          ],
          deliverables: "Deliverables Needed",
          deliverableOptions: [
            "Exterior & Interior 4K Stills",
            "Full Package (15-20 Stills + 4K Walkthrough)",
            "3D Walkthrough Animation Only",
            "Masterplan / Aerial / 360 Panorama",
            "Monthly Studio Overflow Retainer"
          ],
          area: "Approximate Building Scale",
          areas: [
            "Under 100 m2",
            "100 to 200 m2",
            "200 to 400 m2",
            "Over 400 m2 / Multi-Villa Estate",
            "Custom View List"
          ],
          timeline: "Target Presentation / Launch Window",
          timelines: [
            "Urgent (Within 14 Days)",
            "2 to 4 Weeks",
            "1 to 2 Months",
            "Flexible / Planning Stage"
          ],
          notes: "Project Location, Drive Link, or Key Decisions to Lock",
          notesPlaceholder: "e.g. 3BR villa in Bingin, SketchUp model ready on Drive, owner material sign-off next month..."
        },
        previewLabel: "GENERATED BRIEF PREVIEW",
        submitWa: "Send Brief via WhatsApp",
        submitEmail: "Send Brief via Email",
        copyBtn: "Copy Brief",
        copiedToast: "Brief copied to clipboard.",
        addressLabel: "Bali Studio",
        addressValue: "Jl. Sekar Jepun V No.23, Kesiman Kertalangu, Denpasar Timur, Bali 80237, Indonesia",
        hoursValue: "Mon to Sat, 09:00 to 18:00 WITA (GMT+8)",
        waTemplateIntro: "Hello BLACK RNDR team, we would like to request a 24-hour scope & schedule check:"
      },
      footer: {
        tagline: "Make your design look real. External 3D visualization partner for contractors, architects, and property developers.",
        channelsLabel: "OFFICIAL STUDIO CHANNELS",
        mapsLink: "Open Studio in Google Maps ↗",
        showreelLink: "YouTube Showreel",
        rights: "2026 BLACK RNDR Studio, Denpasar, Bali. All portfolio works shown with permission."
      }
    },

    id: {
      meta: {
        title: "BLACK RNDR | Partner Visualisasi Arsitektur 3D di Bali",
        description: "Galeri karya pilihan 2025/2026 berupa foto render 4K, film walkthrough, dan studi pencahayaan tropis dari studio kami di Bali untuk kontraktor, arsitek, serta developer."
      },
      nav: {
        sublabel: "ARCHITECTURAL 3D STUDIO // BALI",
        work: "Portofolio",
        accuracy: "Akurasi CAD",
        pillars: "Keunggulan B2B",
        services: "Layanan & SLA",
        process: "Alur & QC",
        faq: "Tanya Jawab",
        cta: "Kirim Brief"
      },
      hero: {
        overline: "00 / PARTNER VISUALISASI 3D EKSTERNAL // BALI & GLOBAL",
        serifHeadline: "Visual Arsitektur Presisi, 100% Mengikuti Gambar Kerja.",
        subLead: "Partner produksi 3D untuk kontraktor, studio arsitektur, dan developer properti.",
        subBody: "Galeri karya pilihan 2025/2026 berupa foto render 4K, film walkthrough, dan studi pencahayaan tropis dari studio kami di Bali untuk kontraktor, arsitek, serta developer.",
        primaryCta: "Kirim Brief Proyek",
        secondaryCta: "Putar Showreel",
        showreelCaption: "Showreel Resmi Studio (Visualisasi Arsitektur 3D, Walkthrough & Komersial)",
        kpis: [
          { value: "90+", label: "Proyek Terdata 2025/2026" },
          { value: "7+ Thn", label: "Pengalaman Render & Animasi 3D" },
          { value: "4-Point", label: "Standar Audit Visual QC" },
          { value: "3x", label: "Kuota Revisi Minor Gratis" }
        ]
      },
      work: {
        overline: "01 / ARSIP PORTOFOLIO RESMI (2025/2026)",
        titleLead: "Proyek Arsitektur",
        titleAccent: "& Komersial Pilihan",
        intro: "Rangkaian proyek non-NDA yang telah kami selesaikan bersama kontraktor, studio design-build, arsitek, dan developer di Bali, nasional, hingga klien internasional.",
        filters: {
          all: "Semua Proyek",
          villa: "Villa & Residensial",
          hospitality: "Hospitality & Resort",
          commercial: "Komersial",
          masterplan: "Masterplan"
        },
        qcBadge: "Lulus Audit 4-Point QC",
        viewCase: "Lihat Detail Proyek",
        watchVideo: "Putar Video Walkthrough",
        requestSimilar: "Tanyakan Lingkup Serupa",
        modalSpecs: "INFORMASI PROYEK",
        modalLocation: "Lokasi",
        modalYear: "Tahun",
        modalCategory: "Tipologi",
        modalDeliverables: "Output Kerja",
        modalDecisionLabel: "FOKUS KEPUTUSAN ARSITEKTURAL"
      },
      accuracy: {
        overline: "02 / BUKTI AKURASI GAMBAR KERJA KE RENDER",
        titleLead: "100% Mengikuti Gambar Kerja,",
        titleAccent: "Terkalibrasi Iklim Cahaya Tropis",
        intro: "Geser garis pembanding untuk melihat transisi dari model 3D mentah menuju hasil akhir dengan jatuhnya bayangan matahari, kedalaman air kolam, dan tekstur material yang jujur.",
        beforeBadge: "SEBELUM // MODEL 3D & WIREFRAME",
        afterBadge: "SESUDAH // RENDER FINAL LULUS 4-POINT QC",
        sliderAria: "Bandingkan model geometri awal dengan hasil render fotorealistik akhir",
        callouts: [
          {
            code: "+0.00 FFL // GEOMETRI",
            title: "Elevasi & Proporsi Presisi",
            body: "Lebar tritisan atap, kusen bukaan kaca, hingga tinggi anak tangga mengikuti ukuran DWG dan model SketchUp Anda secara presisi."
          },
          {
            code: "2700K // PENCAHAYAAN",
            title: "Keseimbangan Cahaya Alami & Lampu Ruang",
            body: "Arah matahari tropis dipadukan dengan lampu hangat 2700K sehingga area luar tetap jelas tanpa membuat kaca terlihat putih pecah."
          },
          {
            code: "PBR // MATERIALITAS",
            title: "Kejujuran Tekstur Batu, Kayu & Lanskap",
            body: "Kekasaran batu kapur, serat kayu jati, pantulan air kolam renang, serta kerapatan tanaman tropis Bali tampil sesuai spesifikasi material."
          }
        ]
      },
      pillars: {
        overline: "03 / DIRANCANG UNTUK TIM PROYEK AKTIF",
        titleLead: "Tambahan Kapasitas Visual",
        titleAccent: "Tanpa Beban Biaya Tim Internal",
        intro: "Render yang tepat bukan sekadar gambar indah. Visual yang terukur menyamakan persepsi owner sebelum SPK turun dan menjaga jadwal proyek Anda tetap aman.",
        items: [
          {
            index: "01",
            audience: "KONTRAKTOR & DESIGN-BUILD",
            title: "Kunci Persetujuan Owner Sebelum SPK",
            body: "Uji arah cahaya sore, lampu interior 2700K, sambungan plafon kayu jati, hingga tekstur batu paras langsung di 3D. Owner lebih cepat setuju dan tidak mengubah material saat tukang sudah bekerja.",
            proof: "HASIL // MENCEGAH BONGKAR ULANG DI LAPANGAN"
          },
          {
            index: "02",
            audience: "STUDIO ARSITEKTUR & INTERIOR",
            title: "Atasi Antrean View Saat Deadline Mepet",
            body: "Saat tim internal Anda penuh atau jadwal presentasi bertumpuk, kami masuk mengikuti standar file kerja Anda agar kualitas cahaya, proporsi, dan framing kamera konsisten di setiap sudut ruang.",
            proof: "HASIL // INTEGRASI RAPI SKETCHUP, REVIT & DWG"
          },
          {
            index: "03",
            audience: "DEVELOPER PROPERTI & VILLA",
            title: "Siapkan Materi Pre-Sales Sejak Tahap Gambar",
            body: "Ubah denah DWG menjadi foto render utama, tampilan udara kawasan, dan video walkthrough 4K agar calon pembeli maupun investor langsung memahami nilai ruang sebelum unit dibangun.",
            proof: "HASIL // MATERI 16:9 & REELS 9:16 SEKALIGUS"
          },
          {
            index: "04",
            audience: "KEMITRAAN WHITE-LABEL & NDA",
            title: "Dukungan Produksi Rahasia (White-Label)",
            body: "Seluruh gambar kerja dan identitas klien Anda terlindungi NDA penuh. Hubungan langsung dengan owner tetap di tangan Anda, sementara kami menyiapkan preview kamera hingga file final tepat waktu.",
            proof: "HASIL // FILE BERSIH TANPA WATERMARK + NDA"
          }
        ]
      },
      services: {
        overline: "04 / LINGKUP LAYANAN & ESTIMASI WAKTU (SLA)",
        titleLead: "Pilihan Lingkup Kerja",
        titleAccent: "Dengan Jadwal Pengiriman Terukur",
        intro: "Setiap proyek diawali pengecekan berkas kerja dan antrean studio agar estimasi jadwal kirim benar-benar realistis sejak hari pertama.",
        selectScope: "Pilih ke Brief",
        cards: [
          {
            code: "PAKET 01 // STILL RENDER",
            title: "Render Foto Eksterior & Interior",
            sla: "5-10 Hari Kerja",
            specs: ["10 s/d 20 Sudut Pandang Resolusi Tinggi (4K)", "Suasana Siang, Matahari Sore & Malam 2700K", "Komposisi Sudut Pandang Manusia (1.6m)"],
            delivIndex: 0
          },
          {
            code: "PAKET 02 // ANIMASI 3D",
            title: "Video Walkthrough & Paket Pre-Sales",
            sla: "14-20 Hari Kerja",
            specs: ["Animasi Kamera Halus Durasi 30-120 Detik", "Format Presentasi 16:9 & Vertikal 9:16", "Termasuk 10 s/d 20 Foto Render Terkoordinasi"],
            delivIndex: 1
          },
          {
            code: "PAKET 03 // KAWASAN",
            title: "Masterplan, Udara & Panorama 360",
            sla: "14-21 Hari Kerja",
            specs: ["Bird's-Eye View Kawasan & Kontur Lahan", "Denah Lantai 3D & Variasi Tipe Unit", "Tur Interaktif 360 Derajat untuk Investor"],
            delivIndex: 3
          },
          {
            code: "PAKET 04 // RETAINER",
            title: "Partner Overflow Studio Bulanan",
            sla: "Pengiriman Mingguan",
            specs: ["Alokasi Antrean Produksi Rutin Terdedikasi", "Menyesuaikan Standar Warna & Cahaya Studio Anda", "Kerahasiaan White-Label NDA Tanpa Biaya Tetap"],
            delivIndex: 4
          }
        ],
        guardrail: "KETENTUAN STANDAR STUDIO // Termasuk maksimal 3x revisi minor gratis per lingkup kerja | Hak pakai penuh berpindah setelah pelunasan | Jaminan kerahasiaan NDA | File proyek tersimpan aman selama 90 hari | Jadwal pasti dikonfirmasi dalam 24 jam setelah pengecekan file."
      },
      process: {
        overline: "05 / ALUR PRODUKSI & KONTROL KUALITAS",
        titleLead: "Empat Tahap Terkontrol,",
        titleAccent: "Bebas Kejutan Saat Deadline",
        intro: "Tidak ada satu pun gambar yang dikirim ke meja klien Anda sebelum melewati pemeriksaan internal 4-Point Visual QC.",
        steps: [
          {
            num: "01",
            title: "Cek File & Lingkup Kerja",
            body: "Kirimkan model SketchUp/Revit atau gambar kerja DWG, referensi material, dan daftar view. Kami memeriksa kesiapan file dan mengonfirmasi jadwal dalam 24 jam.",
            gate: "TAHAP 01 // AUDIT TEKNIS 24 JAM"
          },
          {
            num: "02",
            title: "Kunci Massa 3D & Sudut Kamera",
            body: "Tim kami menyusun geometri bangunan dan mengirimkan draf sudut kamera (tinggi mata 1.6m maupun udara) agar komposisi disepakati sejak awal.",
            gate: "TAHAP 02 // KUNCI GEOMETRI & FRAMING"
          },
          {
            num: "03",
            title: "Pencahayaan, Material & 3x Revisi",
            body: "Kami mengatur arah matahari, lampu hangat interior, serta detail tekstur, lalu menyempurnakannya melalui maksimal 3 putaran revisi minor.",
            gate: "TAHAP 03 // MAKSIMAL 3X REVISI MINOR"
          },
          {
            num: "04",
            title: "Audit 4-Point QC & Serah Terima 4K",
            body: "Setelah lulus pemeriksaan Project Lead, seluruh foto resolusi tinggi dan video 4K diserahkan rapi melalui folder Google Drive proyek.",
            gate: "TAHAP 04 // SERAH TERIMA 4K + ARSIP 90 HARI"
          }
        ],
        qcTitle: "Standar Wajib Audit Visual 4-Point QC",
        qcSub: "Diperiksa langsung oleh Project Lead sebelum dikirim ke Anda:",
        qcItems: [
          { tag: "01", title: "Arah Matahari & Eksposur Seimbang" },
          { tag: "02", title: "Kejujuran Material PBR & Tanaman Bali" },
          { tag: "03", title: "Tinggi Mata 1.6m & Garis Vertikal Tegak" },
          { tag: "04", title: "100% Sesuai Gambar CAD & Catatan Revisi" }
        ]
      },
      faq: {
        overline: "06 / PERTANYAAN UMUM B2B",
        titleLead: "Jawaban Praktis untuk",
        titleAccent: "Kontraktor, PM & Arsitek Prinsipal",
        items: [
          {
            q: "File apa saja yang perlu kami kirim untuk mulai cek jadwal dan lingkup kerja?",
            a: "Idealnya file 3D (.skp, .rvt, .fbx, atau .3ds) atau gambar kerja 2D AutoCAD/PDF (denah, tampak, potongan), ditambah referensi suasana/material dan perkiraan jumlah sudut pandang. Jika baru tersedia gambar 2D CAD, tim kami siap mengerjakan pemodelan 3D dari awal."
          },
          {
            q: "Berapa lama estimasi pengerjaan untuk proyek baru?",
            a: "Durasi pengerjaan menyesuaikan luas bangunan dan jumlah sudut pandang: rata-rata 5 sampai 10 hari kerja untuk paket foto render, dan 14 sampai 20 hari kerja untuk paket foto sekaligus video walkthrough 4K. Kirimkan file kerja Anda untuk kepastian jadwal."
          },
          {
            q: "Bagaimana aturan revisi agar jadwal presentasi ke owner tidak molor?",
            a: "Setiap paket mencakup maksimal 3 putaran revisi minor gratis untuk penyesuaian material, suasana lampu, lanskap, dan furnitur pendukung. Karena sudut kamera dan bentuk bangunan sudah dikunci pada Tahap 02, jadwal presentasi tetap terjaga."
          },
          {
            q: "Apakah BLACK RNDR bisa bekerja sistem white-label dengan perjanjian NDA?",
            a: "Bisa sepenuhnya. Mayoritas mitra kami adalah kontraktor, studio design-build, dan biro arsitektur. Kami menandatangani NDA, menyerahkan file bersih tanpa watermark studio kami untuk presentasi Anda, dan tidak pernah mengunggah proyek berstatus NDA ke publik."
          },
          {
            q: "Siapa pemegang hak pakai visual akhir dan berapa lama file kerja disimpan?",
            a: "Hak pakai presentasi dan komersial berpindah sepenuhnya kepada Anda setelah pelunasan selesai. Seluruh file kerja kami simpan dengan aman di server studio selama 90 hari pasca-pengiriman jika sewaktu-waktu tim Anda memerlukan penyesuaian tambahan."
          },
          {
            q: "Apakah tersedia kerja sama retainer bulanan untuk tim dengan proyek rutin?",
            a: "Tersedia. Skema Partner Overflow Bulanan memberikan kuota produksi mingguan terdedikasi yang mengikuti standar warna dan gaya visual studio Anda, jauh lebih efisien dibandingkan menambah beban tetap tim internal."
          }
        ]
      },
      brief: {
        overline: "07 / KIRIM BRIEF PROYEK",
        titleLead: "Kirim Model atau Gambar Kerja",
        titleAccent: "Untuk Cek Lingkup dalam 24 Jam",
        intro: "Pilih detail kebutuhan proyek Anda di bawah ini untuk membuat pesan brief rapi yang langsung terhubung ke WhatsApp atau Email tim studio kami di Denpasar.",
        fields: {
          name: "Nama Anda & Nama Studio / Perusahaan",
          namePlaceholder: "Contoh: Pak Hendra / PT Bali Karya Konstruksi",
          role: "Peran Tim Anda",
          roles: [
            "Kontraktor / Design-Build",
            "Studio Arsitektur / Interior",
            "Developer Properti",
            "Partner Studio Luar Negeri (White-Label)",
            "Pemilik Villa / Investor"
          ],
          projectType: "Jenis Proyek",
          projectTypes: [
            "Villa & Residensial",
            "Hospitality & Resort",
            "Komersial & Publik",
            "Masterplan / Kawasan Multi-Unit"
          ],
          fileStatus: "Kesiapan File Saat Ini",
          fileStatuses: [
            "Model 3D Siap (.skp / .rvt / .fbx)",
            "Gambar Kerja 2D CAD / PDF Siap",
            "Baru Sketsa Konsep & Moodboard"
          ],
          deliverables: "Kebutuhan Output Visual",
          deliverableOptions: [
            "Foto Render Eksterior & Interior 4K",
            "Paket Lengkap (15-20 Foto + Video Walkthrough 4K)",
            "Khusus Video Animasi Walkthrough 3D",
            "Masterplan / Udara / Panorama 360",
            "Kerja Sama Retainer Overflow Bulanan"
          ],
          area: "Perkiraan Luas Bangunan / Skala",
          areas: [
            "Di bawah 100 m2",
            "100 sampai 200 m2",
            "200 sampai 400 m2",
            "Di atas 400 m2 / Kawasan Multi-Unit",
            "Berdasarkan Daftar View Khusus"
          ],
          timeline: "Target Waktu Presentasi / Peluncuran",
          timelines: [
            "Mendesak (Dalam 14 Hari)",
            "2 sampai 4 Minggu",
            "1 sampai 2 Bulan",
            "Fleksibel / Tahap Perencanaan"
          ],
          notes: "Lokasi Proyek, Link Google Drive, atau Catatan Khusus",
          notesPlaceholder: "Contoh: Villa 3KT di Bingin, file SketchUp sudah siap di Drive, untuk persetujuan material owner awal bulan depan..."
        },
        previewLabel: "PRATINJAU PESAN BRIEF",
        submitWa: "Kirim Brief ke WhatsApp",
        submitEmail: "Kirim Brief lewat Email",
        copyBtn: "Salin Brief",
        copiedToast: "Teks brief berhasil disalin.",
        addressLabel: "Studio Bali",
        addressValue: "Jl. Sekar Jepun V No.23, Kesiman Kertalangu, Denpasar Timur, Bali 80237, Indonesia",
        hoursValue: "Senin s/d Sabtu, 09.00 s/d 18.00 WITA",
        waTemplateIntro: "Halo tim BLACK RNDR, kami ingin mengecek lingkup kerja dan ketersediaan jadwal untuk proyek berikut:"
      },
      footer: {
        tagline: "Make your design look real. Partner visualisasi 3D eksternal untuk kontraktor, arsitek, dan developer properti.",
        channelsLabel: "KANAL RESMI STUDIO",
        mapsLink: "Buka Lokasi di Google Maps ↗",
        showreelLink: "Showreel YouTube",
        rights: "2026 BLACK RNDR Studio, Denpasar, Bali. Seluruh karya portofolio ditampilkan atas izin resmi."
      }
    }
  };

  /* 4. Application State */
  const state = {
    lang: localStorage.getItem("br_lang") === "id" ? "id" : "en",
    theme: localStorage.getItem("br_theme") === "light" ? "light" : "dark",
    activeFilter: "all",
    compareMode: "wireframe",
    compareSplit: 50,
    openFaqIndex: 0,
    activeProject: null,
    activeImageIndex: 0,
    lastFocusedElement: null,
    brief: {
      roleIdx: 0,
      typeIdx: 0,
      fileIdx: 0,
      delivIndices: [0],
      areaIdx: 1,
      timelineIdx: 1
    }
  };

  /* Helper: Resolve nested path on dictionary */
  function getByPath(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
  }

  /* 5. Theme Controller */
  function applyTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("br_theme", state.theme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", state.theme === "light" ? "#F5F2EB" : "#0C0C0F");
    }

    const themeLabel = document.getElementById("theme-label");
    if (themeLabel) {
      themeLabel.textContent = state.theme === "dark" ? "LIGHT" : "DARK";
    }
  }

  /* 6. Works Gallery Renderer & Filter Controller */
  function updateFilterCounts() {
    const counts = {
      all: PROJECTS.length,
      villa: PROJECTS.filter((p) => p.category === "villa").length,
      hospitality: PROJECTS.filter((p) => p.category === "hospitality").length,
      commercial: PROJECTS.filter((p) => p.category === "commercial").length,
      masterplan: PROJECTS.filter((p) => p.category === "masterplan").length
    };
    Object.keys(counts).forEach((key) => {
      const el = document.querySelector(`[data-filter-count="${key}"]`);
      if (el) el.textContent = String(counts[key]);
    });
  }

  function renderWorksGrid() {
    const grid = document.getElementById("works-grid");
    if (!grid) return;
    const dict = COPY[state.lang].work;
    const list = state.activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === state.activeFilter);

    grid.innerHTML = "";
    list.forEach((project, idx) => {
      const card = document.createElement("article");
      card.className = "br-project-card";

      const thumb = document.createElement("div");
      thumb.className = "br-project-thumb";
      thumb.setAttribute("role", "button");
      thumb.setAttribute("tabindex", "0");
      thumb.setAttribute("aria-label", `${dict.viewCase}: ${project.title}`);

      const img = document.createElement("img");
      img.src = project.images[0];
      img.alt = `${project.title} - ${project.location}`;
      img.loading = idx < 3 ? "eager" : "lazy";
      img.width = 1600;
      img.height = 1050;

      const badges = document.createElement("div");
      badges.className = "br-project-badges";

      const catBadge = document.createElement("span");
      catBadge.className = "br-project-pill-dark";
      catBadge.textContent = dict.filters[project.category] || project.category;

      const countBadge = document.createElement("span");
      countBadge.className = "br-project-pill-dark";
      countBadge.textContent = project.videoUrl
        ? `${project.images.length}P + VIDEO`
        : `${project.images.length} PLATES`;

      badges.appendChild(catBadge);
      badges.appendChild(countBadge);
      thumb.appendChild(img);
      thumb.appendChild(badges);

      const openHandler = () => openCaseModal(project.id);
      thumb.addEventListener("click", openHandler);
      thumb.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });

      const body = document.createElement("div");
      body.className = "br-project-body";

      const meta = document.createElement("div");
      meta.className = "br-project-meta";
      const locSpan = document.createElement("span");
      locSpan.textContent = project.location.toUpperCase();
      const yrSpan = document.createElement("span");
      yrSpan.textContent = project.year;
      meta.appendChild(locSpan);
      meta.appendChild(yrSpan);

      const title = document.createElement("h3");
      title.className = "br-project-title";
      title.textContent = project.title;

      const desc = document.createElement("p");
      desc.className = "br-project-desc";
      desc.textContent = project.deliverables[state.lang];

      const footer = document.createElement("div");
      footer.className = "br-project-footer";

      const qc = document.createElement("span");
      qc.className = "br-badge br-badge-qc";
      const dot = document.createElement("span");
      dot.className = "br-qc-dot";
      const qcText = document.createElement("span");
      qcText.textContent = "4-Point QC";
      qc.appendChild(dot);
      qc.appendChild(qcText);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "br-btn br-btn-secondary br-btn-sm";
      btn.textContent = `${dict.viewCase} →`;
      btn.addEventListener("click", openHandler);

      footer.appendChild(qc);
      footer.appendChild(btn);

      body.appendChild(meta);
      body.appendChild(title);
      body.appendChild(desc);
      body.appendChild(footer);

      card.appendChild(thumb);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* 7. Before / After Slider Controller */
  function setCompareSplit(val) {
    const clamped = Math.max(0, Math.min(100, Number(val) || 0));
    state.compareSplit = clamped;
    const stage = document.getElementById("compare-stage");
    const range = document.getElementById("compare-range");
    const readout = document.getElementById("compare-readout");
    if (stage) stage.style.setProperty("--split", `${clamped}%`);
    if (range && Number(range.value) !== clamped) range.value = String(clamped);
    if (readout) readout.textContent = `${Math.round(clamped)}%`;
  }

  function applyCompareStudy() {
    const study = COMPARE_STUDIES[state.compareMode] || COMPARE_STUDIES.wireframe;
    const copy = study[state.lang];

    const imgBefore = document.getElementById("compare-img-before");
    const imgAfter = document.getElementById("compare-img-after");
    const badgeBefore = document.getElementById("compare-badge-before");
    const badgeAfter = document.getElementById("compare-badge-after");
    const caption = document.getElementById("compare-caption");
    const btnWire = document.getElementById("mode-wireframe-btn");
    const btnLight = document.getElementById("mode-lighting-btn");

    if (imgBefore && imgBefore.getAttribute("src") !== study.beforeSrc) {
      imgBefore.src = study.beforeSrc;
    }
    if (imgAfter && imgAfter.getAttribute("src") !== study.afterSrc) {
      imgAfter.src = study.afterSrc;
    }
    if (badgeBefore) badgeBefore.textContent = copy.beforeBadge;
    if (badgeAfter) badgeAfter.textContent = copy.afterBadge;
    if (caption) caption.textContent = copy.caption;

    if (btnWire) {
      btnWire.textContent = COMPARE_STUDIES.wireframe[state.lang].btn;
      btnWire.setAttribute("aria-pressed", String(state.compareMode === "wireframe"));
    }
    if (btnLight) {
      btnLight.textContent = COMPARE_STUDIES.lighting[state.lang].btn;
      btnLight.setAttribute("aria-pressed", String(state.compareMode === "lighting"));
    }
  }

  /* 8. Dynamic Sections Renderer (Callouts, Pillars, Services, Pipeline, FAQ) */
  function renderStructuredSections() {
    const t = COPY[state.lang];

    /* KPIs */
    t.hero.kpis.forEach((kpi, idx) => {
      const valEl = document.querySelector(`[data-kpi-val="${idx}"]`);
      const lblEl = document.querySelector(`[data-kpi-label="${idx}"]`);
      if (valEl) valEl.textContent = kpi.value;
      if (lblEl) lblEl.textContent = kpi.label;
    });

    /* Filter Labels */
    Object.entries(t.work.filters).forEach(([key, label]) => {
      const el = document.querySelector(`[data-filter-label="${key}"]`);
      if (el) el.textContent = label;
    });

    /* Accuracy Callouts */
    const calloutsWrap = document.getElementById("accuracy-callouts");
    if (calloutsWrap) {
      calloutsWrap.innerHTML = "";
      t.accuracy.callouts.forEach((item) => {
        const card = document.createElement("div");
        card.className = "br-callout-card";
        const code = document.createElement("div");
        code.className = "br-callout-code";
        code.textContent = item.code;
        const title = document.createElement("h3");
        title.className = "br-callout-title";
        title.textContent = item.title;
        const body = document.createElement("p");
        body.className = "br-callout-body";
        body.textContent = item.body;
        card.append(code, title, body);
        calloutsWrap.appendChild(card);
      });
    }

    /* 4 B2B Pillars */
    const pillarsGrid = document.getElementById("pillars-grid");
    if (pillarsGrid) {
      pillarsGrid.innerHTML = "";
      t.pillars.items.forEach((item) => {
        const card = document.createElement("article");
        card.className = "br-pillar-card";

        const top = document.createElement("div");
        top.className = "br-pillar-top";
        const idxBadge = document.createElement("span");
        idxBadge.className = "br-badge br-badge-gold";
        idxBadge.textContent = `•─── ${item.index}`;
        const audBadge = document.createElement("span");
        audBadge.className = "br-badge br-badge-bronze";
        audBadge.textContent = item.audience;
        top.append(idxBadge, audBadge);

        const title = document.createElement("h3");
        title.className = "br-pillar-title";
        title.textContent = item.title;

        const body = document.createElement("p");
        body.className = "br-pillar-copy";
        body.textContent = item.body;

        const proof = document.createElement("div");
        proof.className = "br-pillar-proof";
        proof.textContent = item.proof;

        card.append(top, title, body, proof);
        pillarsGrid.appendChild(card);
      });
    }

    /* Services & Turnaround SLA */
    const servicesGrid = document.getElementById("services-grid");
    if (servicesGrid) {
      servicesGrid.innerHTML = "";
      t.services.cards.forEach((item) => {
        const card = document.createElement("article");
        card.className = "br-service-card";

        const header = document.createElement("div");
        header.className = "br-service-header";

        const left = document.createElement("div");
        const code = document.createElement("div");
        code.className = "br-mono";
        code.style.fontSize = "11px";
        code.style.color = "var(--br-accent-bronze)";
        code.textContent = item.code;

        const title = document.createElement("h3");
        title.className = "br-service-title";
        title.textContent = item.title;
        left.append(code, title);

        const slaBadge = document.createElement("span");
        slaBadge.className = "br-badge br-badge-gold";
        slaBadge.textContent = item.sla;

        header.append(left, slaBadge);

        const ul = document.createElement("ul");
        ul.className = "br-service-list";
        item.specs.forEach((line) => {
          const li = document.createElement("li");
          li.textContent = line;
          ul.appendChild(li);
        });

        const foot = document.createElement("div");
        foot.className = "br-service-foot";
        const qcSpan = document.createElement("span");
        qcSpan.className = "br-mono";
        qcSpan.style.fontSize = "11.5px";
        qcSpan.style.color = "var(--br-text-faint)";
        qcSpan.textContent = "3X REVISIONS + 4-POINT QC";

        const selectBtn = document.createElement("button");
        selectBtn.type = "button";
        selectBtn.className = "br-btn br-btn-secondary br-btn-sm";
        selectBtn.textContent = `${t.services.selectScope} →`;
        selectBtn.addEventListener("click", () => {
          state.brief.delivIndices = [item.delivIndex];
          renderBriefControls();
          updateBriefPreview();
          const briefSec = document.getElementById("brief");
          if (briefSec) briefSec.scrollIntoView({ behavior: "smooth" });
        });

        foot.append(qcSpan, selectBtn);
        card.append(header, ul, foot);
        servicesGrid.appendChild(card);
      });
    }

    const guardrailEl = document.getElementById("services-guardrail");
    if (guardrailEl) guardrailEl.textContent = t.services.guardrail;

    /* 4-Step Pipeline & QC Checklist */
    const pipelineGrid = document.getElementById("pipeline-grid");
    if (pipelineGrid) {
      pipelineGrid.innerHTML = "";
      t.process.steps.forEach((step) => {
        const card = document.createElement("article");
        card.className = "br-step-card";

        const num = document.createElement("div");
        num.className = "br-step-num";
        num.textContent = `Step ${step.num}`;

        const title = document.createElement("h3");
        title.className = "br-step-title";
        title.textContent = step.title;

        const desc = document.createElement("p");
        desc.className = "br-step-desc";
        desc.textContent = step.body;

        const gate = document.createElement("div");
        gate.className = "br-step-gate";
        gate.textContent = step.gate;

        card.append(num, title, desc, gate);
        pipelineGrid.appendChild(card);
      });
    }

    const qcPoints = document.getElementById("qc-points");
    if (qcPoints) {
      qcPoints.innerHTML = "";
      t.process.qcItems.forEach((qc) => {
        const item = document.createElement("div");
        item.className = "br-qc-point";
        const badge = document.createElement("span");
        badge.className = "br-badge br-badge-qc";
        badge.textContent = qc.tag;
        const txt = document.createElement("span");
        txt.textContent = qc.title;
        item.append(badge, txt);
        qcPoints.appendChild(item);
      });
    }

    /* FAQ Accordion */
    const faqList = document.getElementById("faq-list");
    if (faqList) {
      faqList.innerHTML = "";
      t.faq.items.forEach((item, idx) => {
        const isOpen = state.openFaqIndex === idx;
        const wrap = document.createElement("div");
        wrap.className = `br-faq-item${isOpen ? " is-open" : ""}`;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "br-faq-trigger";
        btn.setAttribute("aria-expanded", String(isOpen));
        const panelId = `faq-panel-${idx}`;
        btn.setAttribute("aria-controls", panelId);

        const qSpan = document.createElement("span");
        qSpan.textContent = item.q;
        const icon = document.createElement("span");
        icon.className = "br-faq-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = isOpen ? "-" : "+";
        btn.append(qSpan, icon);

        const panel = document.createElement("div");
        panel.id = panelId;
        panel.className = "br-faq-panel";
        if (!isOpen) panel.hidden = true;
        panel.textContent = item.a;

        btn.addEventListener("click", () => {
          state.openFaqIndex = state.openFaqIndex === idx ? -1 : idx;
          renderStructuredSections();
        });

        wrap.append(btn, panel);
        faqList.appendChild(wrap);
      });
    }
  }

  /* 9. Interactive Project Brief Configurator */
  function populateSelect(selectEl, options, selectedIdx) {
    if (!selectEl) return;
    selectEl.innerHTML = "";
    options.forEach((label, idx) => {
      const opt = document.createElement("option");
      opt.value = String(idx);
      opt.textContent = label;
      if (idx === selectedIdx) opt.selected = true;
      selectEl.appendChild(opt);
    });
  }

  function renderBriefControls() {
    const f = COPY[state.lang].brief.fields;

    const nameInput = document.getElementById("brief-name");
    if (nameInput) nameInput.placeholder = f.namePlaceholder;

    const notesInput = document.getElementById("brief-notes");
    if (notesInput) notesInput.placeholder = f.notesPlaceholder;

    const copyBtnLbl = document.getElementById("brief-copy-label");
    if (copyBtnLbl) copyBtnLbl.textContent = COPY[state.lang].brief.copyBtn;

    populateSelect(document.getElementById("brief-role"), f.roles, state.brief.roleIdx);
    populateSelect(document.getElementById("brief-area"), f.areas, state.brief.areaIdx);
    populateSelect(document.getElementById("brief-timeline"), f.timelines, state.brief.timelineIdx);

    /* Single-select Project Type Chips */
    const typeWrap = document.getElementById("brief-type-chips");
    if (typeWrap) {
      typeWrap.innerHTML = "";
      f.projectTypes.forEach((label, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "br-chip-btn";
        btn.setAttribute("aria-pressed", String(state.brief.typeIdx === idx));
        btn.textContent = label;
        btn.addEventListener("click", () => {
          state.brief.typeIdx = idx;
          renderBriefControls();
          updateBriefPreview();
        });
        typeWrap.appendChild(btn);
      });
    }

    /* Single-select File Readiness Chips */
    const fileWrap = document.getElementById("brief-file-chips");
    if (fileWrap) {
      fileWrap.innerHTML = "";
      f.fileStatuses.forEach((label, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "br-chip-btn";
        btn.setAttribute("aria-pressed", String(state.brief.fileIdx === idx));
        btn.textContent = label;
        btn.addEventListener("click", () => {
          state.brief.fileIdx = idx;
          renderBriefControls();
          updateBriefPreview();
        });
        fileWrap.appendChild(btn);
      });
    }

    /* Multi-select Deliverables Chips */
    const delivWrap = document.getElementById("brief-deliv-chips");
    if (delivWrap) {
      delivWrap.innerHTML = "";
      f.deliverableOptions.forEach((label, idx) => {
        const active = state.brief.delivIndices.includes(idx);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "br-chip-btn";
        btn.setAttribute("aria-pressed", String(active));
        btn.textContent = label;
        btn.addEventListener("click", () => {
          if (state.brief.delivIndices.includes(idx)) {
            if (state.brief.delivIndices.length > 1) {
              state.brief.delivIndices = state.brief.delivIndices.filter((i) => i !== idx);
            }
          } else {
            state.brief.delivIndices = [...state.brief.delivIndices, idx].sort((a, b) => a - b);
          }
          renderBriefControls();
          updateBriefPreview();
        });
        delivWrap.appendChild(btn);
      });
    }
  }

  function buildBriefMessage() {
    const b = COPY[state.lang].brief;
    const f = b.fields;
    const isId = state.lang === "id";

    const nameVal = (document.getElementById("brief-name")?.value || "").trim()
      || (isId ? "(Belum diisi)" : "(To be confirmed)");
    const notesVal = (document.getElementById("brief-notes")?.value || "").trim()
      || (isId ? "Mohon info jadwal cek file kerja." : "Please advise schedule availability after file check.");

    const roleText = f.roles[state.brief.roleIdx] || f.roles[0];
    const typeText = f.projectTypes[state.brief.typeIdx] || f.projectTypes[0];
    const fileText = f.fileStatuses[state.brief.fileIdx] || f.fileStatuses[0];
    const delivText = state.brief.delivIndices.map((i) => f.deliverableOptions[i]).filter(Boolean).join(", ");
    const areaText = f.areas[state.brief.areaIdx] || f.areas[0];
    const timeText = f.timelines[state.brief.timelineIdx] || f.timelines[0];

    const lines = isId
      ? [
          b.waTemplateIntro,
          "",
          `• Nama / Studio: ${nameVal}`,
          `• Peran: ${roleText}`,
          `• Tipologi Proyek: ${typeText}`,
          `• Kesiapan File: ${fileText}`,
          `• Kebutuhan Output: ${delivText}`,
          `• Perkiraan Skala: ${areaText}`,
          `• Target Waktu: ${timeText}`,
          `• Catatan / Link File: ${notesVal}`
        ]
      : [
          b.waTemplateIntro,
          "",
          `• Name / Studio: ${nameVal}`,
          `• Role: ${roleText}`,
          `• Project Typology: ${typeText}`,
          `• File Readiness: ${fileText}`,
          `• Deliverables: ${delivText}`,
          `• Building Scale: ${areaText}`,
          `• Target Timeline: ${timeText}`,
          `• Notes / File Link: ${notesVal}`
        ];

    return {
      body: lines.join("\n"),
      subject: isId
        ? `Brief Proyek 3D BLACK RNDR - ${typeText} (${nameVal})`
        : `BLACK RNDR 3D Project Brief - ${typeText} (${nameVal})`
    };
  }

  function updateBriefPreview() {
    const { body, subject } = buildBriefMessage();
    const previewEl = document.getElementById("brief-preview");
    const waBtn = document.getElementById("brief-wa-btn");
    const mailBtn = document.getElementById("brief-email-btn");

    if (previewEl) previewEl.textContent = body;
    if (waBtn) {
      waBtn.href = `https://api.whatsapp.com/send/?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(body)}`;
    }
    if (mailBtn) {
      mailBtn.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  }

  /* 10. Lightbox Case Study Modal & Showreel Modal */
  function renderCaseModalGallery() {
    const p = state.activeProject;
    if (!p) return;

    const mainImg = document.getElementById("case-main-img");
    const thumbs = document.getElementById("case-thumbs");
    if (mainImg) {
      mainImg.src = p.images[state.activeImageIndex] || p.images[0];
      mainImg.alt = `${p.title} (${state.activeImageIndex + 1}/${p.images.length})`;
    }

    if (thumbs) {
      thumbs.innerHTML = "";
      p.images.forEach((src, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `br-case-thumb-btn${idx === state.activeImageIndex ? " is-active" : ""}`;
        btn.setAttribute("aria-label", `View render ${idx + 1}`);
        const im = document.createElement("img");
        im.src = src;
        im.alt = "";
        btn.appendChild(im);
        btn.addEventListener("click", () => {
          state.activeImageIndex = idx;
          renderCaseModalGallery();
        });
        thumbs.appendChild(btn);
      });
    }
  }

  function populateCaseModalText() {
    const p = state.activeProject;
    if (!p) return;
    const dict = COPY[state.lang].work;

    const titleEl = document.getElementById("case-modal-title");
    const locEl = document.getElementById("case-spec-location");
    const yrEl = document.getElementById("case-spec-year");
    const catEl = document.getElementById("case-spec-category");
    const delivEl = document.getElementById("case-spec-deliverables");
    const decEl = document.getElementById("case-decision-body");
    const vidLink = document.getElementById("case-video-link");

    if (titleEl) titleEl.textContent = p.title;
    if (locEl) locEl.textContent = p.location;
    if (yrEl) yrEl.textContent = p.year;
    if (catEl) catEl.textContent = dict.filters[p.category] || p.category;
    if (delivEl) delivEl.textContent = p.deliverables[state.lang];
    if (decEl) decEl.textContent = p.decision[state.lang];

    if (vidLink) {
      if (p.videoUrl) {
        vidLink.href = p.videoUrl;
        vidLink.hidden = false;
      } else {
        vidLink.hidden = true;
      }
    }
  }

  function openCaseModal(projectId) {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (!found) return;
    state.lastFocusedElement = document.activeElement;
    state.activeProject = found;
    state.activeImageIndex = 0;

    populateCaseModalText();
    renderCaseModalGallery();

    const modal = document.getElementById("case-modal");
    if (modal) {
      modal.hidden = false;
      document.body.classList.add("br-modal-open");
      document.getElementById("case-modal-close")?.focus();
    }
  }

  function closeCaseModal() {
    const modal = document.getElementById("case-modal");
    if (modal && !modal.hidden) {
      modal.hidden = true;
      document.body.classList.remove("br-modal-open");
      state.activeProject = null;
      if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
        state.lastFocusedElement.focus();
      }
    }
  }

  function openShowreelModal() {
    state.lastFocusedElement = document.activeElement;
    const modal = document.getElementById("showreel-modal");
    const wrap = document.getElementById("showreel-frame-wrap");
    if (wrap) {
      wrap.innerHTML = "";
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${YOUTUBE_SHOWREEL_ID}?autoplay=1&rel=0`;
      iframe.title = "BLACK RNDR Official Studio Showreel";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      wrap.appendChild(iframe);
    }
    if (modal) {
      modal.hidden = false;
      document.body.classList.add("br-modal-open");
      document.getElementById("showreel-modal-close")?.focus();
    }
  }

  function closeShowreelModal() {
    const modal = document.getElementById("showreel-modal");
    const wrap = document.getElementById("showreel-frame-wrap");
    if (wrap) wrap.innerHTML = "";
    if (modal && !modal.hidden) {
      modal.hidden = true;
      document.body.classList.remove("br-modal-open");
      if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
        state.lastFocusedElement.focus();
      }
    }
  }

  /* 11. Full Bilingual i18n Synchronization */
  function applyLanguage(lang) {
    state.lang = lang === "id" ? "id" : "en";
    localStorage.setItem("br_lang", state.lang);
    document.documentElement.lang = state.lang;

    const dict = COPY[state.lang];
    document.title = dict.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.meta.description);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = getByPath(dict, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    document.querySelectorAll(".br-lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === state.lang));
    });

    const compareRange = document.getElementById("compare-range");
    if (compareRange) compareRange.setAttribute("aria-label", dict.accuracy.sliderAria);

    renderStructuredSections();
    renderWorksGrid();
    applyCompareStudy();
    renderBriefControls();
    updateBriefPreview();
    if (state.activeProject) populateCaseModalText();
  }

  /* 12. Event Listeners & Initialization */
  function bindEvents() {
    /* Language Switch */
    document.querySelectorAll(".br-lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang");
        if (nextLang && nextLang !== state.lang) applyLanguage(nextLang);
      });
    });

    /* Theme Toggle */
    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    /* Mobile Drawer */
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileDrawer = document.getElementById("mobile-drawer");
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", () => {
        const isOpen = mobileDrawer.classList.toggle("is-open");
        mobileDrawer.hidden = !isOpen;
        mobileBtn.setAttribute("aria-expanded", String(isOpen));
      });
      mobileDrawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileDrawer.classList.remove("is-open");
          mobileDrawer.hidden = true;
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    /* Filter Buttons */
    document.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = btn.getAttribute("data-filter") || "all";
        state.activeFilter = f;
        document.querySelectorAll("[data-filter]").forEach((b) => {
          b.classList.toggle("is-active", b.getAttribute("data-filter") === f);
        });
        renderWorksGrid();
      });
    });

    /* Before / After Slider Range, Pointer Drag & Presets */
    const compareRange = document.getElementById("compare-range");
    const compareStage = document.getElementById("compare-stage");
    if (compareRange) {
      compareRange.addEventListener("input", (e) => {
        setCompareSplit(e.target.value);
      });
    }
    if (compareStage) {
      let dragging = false;
      const updateFromClientX = (clientX) => {
        const rect = compareStage.getBoundingClientRect();
        if (rect.width <= 0) return;
        const pct = ((clientX - rect.left) / rect.width) * 100;
        setCompareSplit(pct);
      };
      compareStage.addEventListener("pointerdown", (e) => {
        if (e.target === compareRange) return;
        dragging = true;
        updateFromClientX(e.clientX);
      });
      window.addEventListener("pointermove", (e) => {
        if (dragging) updateFromClientX(e.clientX);
      });
      window.addEventListener("pointerup", () => {
        dragging = false;
      });
    }

    document.querySelectorAll("[data-split-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setCompareSplit(btn.getAttribute("data-split-preset"));
      });
    });

    document.querySelectorAll("[data-compare-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-compare-mode");
        if (mode && COMPARE_STUDIES[mode]) {
          state.compareMode = mode;
          applyCompareStudy();
        }
      });
    });

    /* Brief Form Inputs */
    ["brief-name", "brief-notes"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", updateBriefPreview);
    });
    document.getElementById("brief-role")?.addEventListener("change", (e) => {
      state.brief.roleIdx = Number(e.target.value) || 0;
      updateBriefPreview();
    });
    document.getElementById("brief-area")?.addEventListener("change", (e) => {
      state.brief.areaIdx = Number(e.target.value) || 0;
      updateBriefPreview();
    });
    document.getElementById("brief-timeline")?.addEventListener("change", (e) => {
      state.brief.timelineIdx = Number(e.target.value) || 0;
      updateBriefPreview();
    });

    document.getElementById("brief-copy-btn")?.addEventListener("click", async () => {
      const { body } = buildBriefMessage();
      const toast = document.getElementById("brief-toast");
      try {
        await navigator.clipboard.writeText(body);
        if (toast) {
          toast.textContent = COPY[state.lang].brief.copiedToast;
          setTimeout(() => {
            toast.textContent = "";
          }, 3000);
        }
      } catch (_err) {
        if (toast) toast.textContent = body.slice(0, 48) + "...";
      }
    });

    /* Showreel Modal Triggers */
    document.getElementById("open-showreel-btn")?.addEventListener("click", openShowreelModal);
    document.getElementById("stage-showreel-btn")?.addEventListener("click", openShowreelModal);
    document.getElementById("showreel-modal-close")?.addEventListener("click", closeShowreelModal);
    document.getElementById("showreel-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "showreel-modal") closeShowreelModal();
    });

    /* Case Study Modal Controls */
    document.getElementById("case-modal-close")?.addEventListener("click", closeCaseModal);
    document.getElementById("case-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "case-modal") closeCaseModal();
    });
    document.getElementById("case-prev-btn")?.addEventListener("click", () => {
      if (!state.activeProject) return;
      const len = state.activeProject.images.length;
      state.activeImageIndex = (state.activeImageIndex - 1 + len) % len;
      renderCaseModalGallery();
    });
    document.getElementById("case-next-btn")?.addEventListener("click", () => {
      if (!state.activeProject) return;
      const len = state.activeProject.images.length;
      state.activeImageIndex = (state.activeImageIndex + 1) % len;
      renderCaseModalGallery();
    });
    document.getElementById("case-brief-btn")?.addEventListener("click", () => {
      const proj = state.activeProject;
      if (proj) {
        const catMap = { villa: 0, hospitality: 1, commercial: 2, masterplan: 3 };
        state.brief.typeIdx = catMap[proj.category] ?? 0;
        const notesEl = document.getElementById("brief-notes");
        if (notesEl && !notesEl.value.trim()) {
          notesEl.value = state.lang === "id"
            ? `Referensi gaya visual: ${proj.title} (${proj.year}).`
            : `Reference visual scope: ${proj.title} (${proj.year}).`;
        }
        renderBriefControls();
        updateBriefPreview();
      }
      closeCaseModal();
      document.getElementById("brief")?.scrollIntoView({ behavior: "smooth" });
    });

    /* Global Keyboard Shortcuts for Modals */
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeCaseModal();
        closeShowreelModal();
      } else if (state.activeProject && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        const len = state.activeProject.images.length;
        state.activeImageIndex = e.key === "ArrowRight"
          ? (state.activeImageIndex + 1) % len
          : (state.activeImageIndex - 1 + len) % len;
        renderCaseModalGallery();
      }
    });
  }

  function handleProjectHash() {
    const rawHash = (window.location.hash || "").replace(/^#/, "").trim();
    if (!rawHash) return;
    const match = PROJECTS.find((p) => p.id === rawHash);
    if (match) {
      document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
      openCaseModal(match.id);
    }
  }

  function init() {
    updateFilterCounts();
    applyTheme(state.theme);
    applyLanguage(state.lang);
    setCompareSplit(50);
    bindEvents();
    handleProjectHash();
    window.addEventListener("hashchange", handleProjectHash);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
