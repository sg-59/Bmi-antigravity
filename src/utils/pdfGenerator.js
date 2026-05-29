import { jsPDF } from 'jspdf';
import { getBMICategory, convertCmToFeetInches } from './bmiCalculator';

/**
 * Generates and downloads a professional PDF BMI Health Report.
 * @param {Object} record - { height, weight, age, gender, bmi, category, date }
 */
export const generateBMIReportPDF = (record) => {
  if (!record) return;

  const { height, weight, age, gender, bmi, date } = record;
  const categoryData = getBMICategory(bmi);
  if (!categoryData) return;

  // Initialize jsPDF (A4 paper size: 210mm x 297mm)
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const categoryName = categoryData.name;
  const advice = categoryData.advice;

  // Color configurations based on category
  let primaryColor = [16, 185, 129]; // Default Normal weight (Green)
  if (categoryName === 'Underweight') primaryColor = [59, 130, 246]; // Blue
  if (categoryName === 'Overweight') primaryColor = [245, 158, 11]; // Orange
  if (categoryName === 'Obese') primaryColor = [239, 68, 68]; // Red

  // Convert height to imperial for secondary display
  const { feet, inches } = convertCmToFeetInches(height);

  // 1. Page Header (Modern Header Banner)
  doc.setFillColor(31, 41, 55); // Dark Slate background
  doc.rect(0, 0, 210, 38, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('PERSONAL HEALTH ASSESSMENT REPORT', 15, 18);
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(156, 163, 175);
  doc.text('BODY MASS INDEX (BMI) ANALYSIS & CLINICAL ADVICE', 15, 26);

  // Print Date on top right of banner
  doc.setFontSize(9);
  doc.text(`Report Date: ${date || new Date().toLocaleDateString()}`, 155, 26);

  // 2. Personal Information Section
  doc.setTextColor(31, 41, 55);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('1. Body Metrics Summary', 15, 52);

  // Divider Line
  doc.setDrawColor(229, 231, 235);
  doc.setLineWidth(0.5);
  doc.line(15, 55, 195, 55);

  // Grid for metrics
  doc.setFillColor(249, 250, 251);
  doc.rect(15, 60, 180, 28, 'F');
  doc.rect(15, 60, 180, 28, 'D');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(107, 114, 128);

  // Grid Headers
  doc.text('HEIGHT', 25, 68);
  doc.text('WEIGHT', 70, 68);
  doc.text('AGE', 115, 68);
  doc.text('GENDER', 160, 68);

  // Grid Values
  doc.setFontSize(12);
  doc.setTextColor(17, 24, 39);
  doc.text(`${height} cm (${feet}'${inches}")`, 25, 78);
  doc.text(`${weight} kg`, 70, 78);
  doc.text(`${age} years`, 115, 78);
  doc.text(gender, 160, 78);

  // 3. BMI Result Section (Huge gauge-like display card)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(31, 41, 55);
  doc.text('2. BMI Index & Classification', 15, 102);

  // Divider Line
  doc.line(15, 105, 195, 105);

  // Result highlight box
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.rect(15, 110, 60, 36, 'F');

  // Text inside the colored box
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('YOUR BMI SCORE', 45, 120, { align: 'center' });
  doc.setFontSize(32);
  doc.text(`${bmi}`, 45, 134, { align: 'center' });

  // Right Details panel of the BMI Classification
  doc.setFillColor(243, 244, 246);
  doc.rect(75, 110, 120, 36, 'F');
  doc.rect(75, 110, 120, 36, 'D');

  doc.setTextColor(17, 24, 39);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('CLASSIFICATION:', 82, 120);

  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.setFontSize(18);
  doc.text(categoryName.toUpperCase(), 82, 130);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(75, 85, 99);
  doc.text(`A healthy BMI is between 18.5 and 24.9. Your category is ${categoryName}.`, 82, 139);

  // 4. Clinical Precautions & Health Guidelines
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(31, 41, 55);
  doc.text('3. Dietary & Lifestyle Recommendations', 15, 160);

  doc.line(15, 163, 195, 163);

  let currentY = 172;

  // Diet Tips
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text('NUTRITIONAL GUIDELINES', 15, currentY);
  currentY += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(55, 65, 81);
  advice.diet.forEach((tip) => {
    // Word wrap support in jsPDF
    const splitText = doc.splitTextToSize(`• ${tip}`, 175);
    doc.text(splitText, 15, currentY);
    currentY += splitText.length * 4.5;
  });

  currentY += 2;

  // Exercise Guidelines
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text('PHYSICAL ACTIVITY & WORKOUT PLAN', 15, currentY);
  currentY += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(55, 65, 81);
  advice.exercise.forEach((tip) => {
    const splitText = doc.splitTextToSize(`• ${tip}`, 175);
    doc.text(splitText, 15, currentY);
    currentY += splitText.length * 4.5;
  });

  currentY += 2;

  // Check if we need to add a page break for the rest of advice (risks/lifestyle)
  if (currentY > 240) {
    doc.addPage();
    currentY = 25;
  }

  // Health Risks
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(220, 38, 38); // Highlight risk warning in red
  doc.text('POTENTIAL WEIGHT-RELATED HEALTH RISKS', 15, currentY);
  currentY += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(55, 65, 81);
  advice.risks.forEach((risk) => {
    const splitText = doc.splitTextToSize(`• ${risk}`, 175);
    doc.text(splitText, 15, currentY);
    currentY += splitText.length * 4.5;
  });

  currentY += 2;

  // Lifestyle tips
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(31, 41, 55);
  doc.text('LIFESTYLE ENHANCEMENTS', 15, currentY);
  currentY += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(55, 65, 81);
  advice.lifestyle.forEach((tip) => {
    const splitText = doc.splitTextToSize(`• ${tip}`, 175);
    doc.text(splitText, 15, currentY);
    currentY += splitText.length * 4.5;
  });

  // 5. Clinical Disclaimer footer
  const footerY = 282;
  doc.setDrawColor(229, 231, 235);
  doc.line(15, footerY - 5, 195, footerY - 5);

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7.5);
  doc.setTextColor(156, 163, 175);
  const disclaimerText = 'Disclaimer: This document is an automated estimation based on standard Body Mass Index (BMI) formulas. BMI is a general screening tool and does not directly measure body fat or account for muscle mass, bone density, or genetic factors. Consult with a qualified physician or healthcare provider for comprehensive medical diagnostic evaluations and personalized nutritional guidance.';
  const splitDisclaimer = doc.splitTextToSize(disclaimerText, 180);
  doc.text(splitDisclaimer, 15, footerY, { align: 'left' });

  // Save the PDF file
  const filename = `BMI_Report_${date ? date.replace(/\//g, '-') : 'Today'}.pdf`;
  doc.save(filename);
};
