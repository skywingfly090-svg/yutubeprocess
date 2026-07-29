import pptxgen from 'pptxgenjs';
import { PPTData, Mascot, VideoMetadata } from '../types';

export function exportToPPTX(pptData: PPTData, mascot: Mascot, videoInfo: VideoMetadata) {
  const pptx = new pptxgen();

  pptx.author = mascot.name;
  pptx.company = '초등 4학년 지식 탐험대';
  pptx.title = pptData.presentationTitle || videoInfo.title;

  // Define layout
  pptx.defineLayout({ name: 'LAYOUT_16_9', width: 10, height: 5.625 });
  pptx.layout = 'LAYOUT_16_9';

  // Master Slide Styling Colors based on theme
  const primaryColor = '3B82F6'; // Sky/Indigo Blue
  const darkTextColor = '1E293B';
  const lightBgColor = 'F8FAFC';

  pptData.slides.forEach((slideData) => {
    const slide = pptx.addSlide();

    // Slide Background
    if (slideData.slideType === 'cover') {
      // Cover slide background card
      slide.addShape('rect', {
        x: 0,
        y: 0,
        w: 10,
        h: 5.625,
        fill: { color: '1E1B4B' }, // Dark Indigo
      });

      // Accent shape
      slide.addShape('roundRect', {
        x: 0.5,
        y: 0.5,
        w: 9,
        h: 4.625,
        fill: { color: '312E81' },
        line: { color: '818CF8', width: 2 },
      });

      // Badge
      slide.addText(`🎓 초등 4학년 맞춤 지식 발표 | 가이드: ${mascot.name}`, {
        x: 0.8,
        y: 0.8,
        w: 8.4,
        h: 0.4,
        fontSize: 14,
        color: 'FDE047',
        bold: true,
      });

      // Main Title
      slide.addText(slideData.title, {
        x: 0.8,
        y: 1.4,
        w: 8.4,
        h: 1.5,
        fontSize: 26,
        color: 'FFFFFF',
        bold: true,
        align: 'left',
        valign: 'top',
      });

      // Subtitle
      if (slideData.subtitle) {
        slide.addText(slideData.subtitle, {
          x: 0.8,
          y: 3.0,
          w: 8.4,
          h: 0.6,
          fontSize: 16,
          color: 'C7D2FE',
        });
      }

      // Mascot Dialogue card
      slide.addShape('roundRect', {
        x: 0.8,
        y: 3.8,
        w: 8.4,
        h: 1.0,
        fill: { color: 'FEF08A' },
        line: { color: 'EAB308', width: 1 },
      });

      slide.addText(`💬 ${mascot.name}: "${slideData.mascotDialogue}"`, {
        x: 1.0,
        y: 3.9,
        w: 8.0,
        h: 0.8,
        fontSize: 13,
        color: '713F12',
        bold: true,
      });
    } else {
      // Content Slides
      slide.addShape('rect', {
        x: 0,
        y: 0,
        w: 10,
        h: 5.625,
        fill: { color: lightBgColor },
      });

      // Top Header Bar
      slide.addShape('rect', {
        x: 0,
        y: 0,
        w: 10,
        h: 0.9,
        fill: { color: '2563EB' },
      });

      // Slide Number
      slide.addText(`${slideData.slideNumber} / ${pptData.slides.length}`, {
        x: 0.4,
        y: 0.25,
        w: 1.0,
        h: 0.4,
        fontSize: 14,
        color: '93C5FD',
        bold: true,
      });

      // Title
      slide.addText(slideData.title, {
        x: 1.4,
        y: 0.2,
        w: 8.2,
        h: 0.5,
        fontSize: 20,
        color: 'FFFFFF',
        bold: true,
      });

      // Main Content Container Card
      slide.addShape('roundRect', {
        x: 0.5,
        y: 1.1,
        w: 6.2,
        h: 3.2,
        fill: { color: 'FFFFFF' },
        line: { color: 'CBD5E1', width: 1 },
      });

      // Bullet Points
      const bulletItems = (slideData.bulletPoints || []).map((bp) => ({
        text: bp,
        options: { fontSize: 13, color: darkTextColor, breakLine: true },
      }));

      slide.addText(bulletItems, {
        x: 0.7,
        y: 1.3,
        w: 5.8,
        h: 2.8,
        bullet: true,
        valign: 'top',
      });

      // Side Mascot Illustration Box
      slide.addShape('roundRect', {
        x: 6.9,
        y: 1.1,
        w: 2.6,
        h: 3.2,
        fill: { color: 'EFF6FF' },
        line: { color: 'BFDBFE', width: 1.5 },
      });

      slide.addText(`🤖 캐릭터 가이드\n(${mascot.name})`, {
        x: 7.0,
        y: 1.3,
        w: 2.4,
        h: 0.6,
        fontSize: 12,
        color: '1E40AF',
        bold: true,
        align: 'center',
      });

      slide.addText(`💬 "${slideData.mascotDialogue}"`, {
        x: 7.0,
        y: 2.0,
        w: 2.4,
        h: 2.1,
        fontSize: 11,
        color: '1E293B',
        align: 'center',
        valign: 'top',
      });

      // Bottom Footer Bar with Speaker Notes summary
      slide.addShape('rect', {
        x: 0.5,
        y: 4.5,
        w: 9.0,
        h: 0.8,
        fill: { color: 'FEF3C7' },
        line: { color: 'FCD34D', width: 1 },
      });

      slide.addText(`🗣️ 발표자 대본: ${slideData.speakerNotes}`, {
        x: 0.7,
        y: 4.55,
        w: 8.6,
        h: 0.7,
        fontSize: 11,
        color: '78350F',
      });
    }

    // Add Slide Speaker Notes to PowerPoint file
    if (slideData.speakerNotes) {
      slide.addNotes(
        `[발표 가이드 - ${mascot.name}]\n${slideData.speakerNotes}\n\n[마스코트 대사]\n${slideData.mascotDialogue}`
      );
    }
  });

  // Save PPTX file
  const fileName = `초4_지식발표_${videoInfo.videoId || 'PPT'}.pptx`;
  pptx.writeFile({ fileName });
}
