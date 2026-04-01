import React, { useState } from 'react';
import { OfferLetter, type OfferData } from './OfferLetter';
import { SalaryCalculator, type SalaryComponentData } from './SalaryCalculator';
import { DetailsForm } from './DetailsForm';
// @ts-ignore
import html2pdf from 'html2pdf.js';

function App() {
  const [formData, setFormData] = useState<OfferData>({
    date: '',
    candidateName: '',
    address: '',
    role: '',
    jobLocation: '',
    joinDate: '',
    joinTime: '',
    offerExpiryDate: '',
    ctc: 0,
    basic: 0,
    hra: 0,
    conveyance: 0,
    special: 0,
    pf: 0,
    pt: 0,
    others: 0,
    othersName: '',
    probationStart: '',
    probationEnd: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'ctc' ? Number(value) : value
    }));
  };

  const handleOthersNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      othersName: e.target.value
    }));
  };

  const handleCtcChange = (newCtc: number) => {
    const basic = newCtc * 0.35;
    const hra = basic * 0.5;
    const conveyance = newCtc * 0.15;
    const special = newCtc - (basic + hra + conveyance);
    const pf = basic * 0.12;
    setFormData(prev => ({ 
      ...prev, 
      ctc: newCtc, basic, hra, conveyance, special, pf 
    }));
  };

  const handleComponentChange = (id: string, field: 'name' | 'annual' | 'type', value: string | number) => {
    if (['basic', 'hra', 'conveyance', 'special', 'pf', 'pt', 'others'].includes(id)) {
      if (field === 'annual') {
        setFormData(prev => ({ ...prev, [id]: Number(value) }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        customComponents: (prev.customComponents || []).map(c => 
          c.id === id ? { ...c, [field]: value } : c
        )
      }));
    }
  };

  const handleAddComponent = () => {
    setFormData(prev => ({
      ...prev,
      customComponents: [
        ...(prev.customComponents || []),
        { id: `custom_${Date.now()}`, name: 'New Component', type: 'EARNING', annual: 0 }
      ]
    }));
  };

  const handleRemoveComponent = (id: string) => {
    setFormData(prev => ({
      ...prev,
      customComponents: (prev.customComponents || []).filter(c => c.id !== id)
    }));
  };

  const salaryComponents: SalaryComponentData[] = [
    { id: 'basic', name: 'Basic', type: 'EARNING', annual: formData.basic },
    { id: 'hra', name: 'House Rent Allowance', type: 'EARNING', annual: formData.hra },
    { id: 'conveyance', name: 'Conveyance Allowance', type: 'EARNING', annual: formData.conveyance || 0 },
    { id: 'special', name: 'Special Allowance', type: 'EARNING', annual: formData.special },
    { id: 'pf', name: 'Provident Fund', type: 'DEDUCTION', annual: formData.pf },
    ...(formData.customComponents || [])
  ];

  const [isBlinking, setIsBlinking] = useState(false);

  const handlePrint = () => {
    // blink the button once on click
    setIsBlinking(true);
    window.setTimeout(() => setIsBlinking(false), 300);

    const element = document.getElementById('offer-letter-content');
    if (!element) return;
    
    // Add export class to remove onscreen margins/shadows for a flawless A4 split
    element.classList.add('pdf-export');

    const opt = {
      margin:       0,
      filename:     `${formData.candidateName.replace(/\s+/g, '_')}_Offer_Letter.pdf`,
      image:        { type: 'jpeg' as const, quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'mm' as const, format: 'a4' as const, orientation: 'portrait' as const },
      pagebreak:    { mode: 'css' }
    };

    html2pdf().set(opt).from(element).save().then(() => {
      // Remove export class after generation
      element.classList.remove('pdf-export');
    });
  };

  return (
    <div className="app-container">
      <div className="controls-panel">
        
        <DetailsForm formData={formData} onChange={handleChange} />

        <SalaryCalculator 
          ctc={formData.ctc} 
          components={salaryComponents} 
          onCtcChange={handleCtcChange} 
          onComponentChange={handleComponentChange} 
          onAddComponent={handleAddComponent}
          onRemoveComponent={handleRemoveComponent}
        />

        <div style={{
          background: '#fff',
          borderRadius: '16px',
          border: '1px solid #e2e8f0',
          padding: '20px',
          fontFamily: 'Inter, sans-serif',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
          marginTop: '20px'
        }}>
          <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '16px', marginBottom: '16px' }}>
            Deductions
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 700, marginBottom: '8px', textTransform: 'uppercase' }}>
                Professional Tax (Monthly)
              </div>
              <input 
                type="number"
                value={Math.round(formData.pt / 12)}
                readOnly
                style={{
                  width: '100%',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '12px',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: '#0f172a',
                  background: '#f8fafc',
                  boxSizing: 'border-box',
                  outline: 'none'
                }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 700, marginBottom: '8px', textTransform: 'uppercase' }}>
                Professional Tax (Annual)
              </div>
              <input 
                type="number"
                value={formData.pt}
                onChange={(e) => handleComponentChange('pt', 'annual', e.target.value)}
                style={{
                  width: '100%',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '12px',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: '#0f172a',
                  background: '#f8fafc',
                  boxSizing: 'border-box',
                  outline: 'none'
                }}
              />
            </div>
          </div>
        </div>

        <div style={{
          background: '#fff',
          borderRadius: '16px',
          border: '1px solid #e2e8f0',
          padding: '20px',
          fontFamily: 'Inter, sans-serif',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
          marginTop: '20px'
        }}>
          <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '16px', marginBottom: '16px' }}>
            Others
          </div>
          <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 700, marginBottom: '8px', textTransform: 'uppercase' }}>
                Component Name
              </div>
              <input 
                type="text"
                value={formData.othersName || ''}
                onChange={handleOthersNameChange}
                placeholder="Others"
                style={{
                  width: '100%',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '12px',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: '#0f172a',
                  background: '#f8fafc',
                  boxSizing: 'border-box',
                  outline: 'none'
                }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 700, marginBottom: '8px', textTransform: 'uppercase' }}>
                Amount (Annual)
              </div>
              <input 
                type="number"
                value={formData.others || 0}
                onChange={(e) => handleComponentChange('others', 'annual', e.target.value)}
                style={{
                  width: '100%',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '12px',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: '#0f172a',
                  background: '#f8fafc',
                  boxSizing: 'border-box',
                  outline: 'none'
                }}
              />
            </div>
          </div>
        </div>

        <hr style={{ margin: '30px 0', border: '1px solid #e2e8f0' }} />

        <button className={`print-btn ${isBlinking ? 'blink' : ''}`} onClick={handlePrint} style={{ marginTop: '30px' }}>
          Download PDF
        </button>
      </div>

      <div className="preview-panel">
        <div id="offer-letter-content">
          <OfferLetter data={formData} />
        </div>
      </div>
    </div>
  );
}

export default App;
