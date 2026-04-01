import React from 'react';
import { User, Briefcase, MapPin, Calendar, Clock, ShieldAlert } from 'lucide-react';
import type { OfferData } from './OfferLetter';

interface Props {
  formData: OfferData;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export const DetailsForm: React.FC<Props> = ({ formData, onChange }) => {
  const Label = ({ icon, text }: { icon: React.ReactNode, text: string }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '11px', fontWeight: 600, letterSpacing: '0.5px', marginBottom: '8px' }}>
      {icon} <span>{text.toUpperCase()}</span>
    </div>
  );

  const inputStyle = {
    width: '100%',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    padding: '12px 16px',
    fontSize: '14px',
    color: '#334155',
    outline: 'none',
    boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
    fontFamily: 'Inter, sans-serif'
  };

  return (
    <div style={{
      background: '#fff',
      borderRadius: '16px',
      border: '1px solid #e2e8f0',
      padding: '24px',
      fontFamily: 'Inter, sans-serif',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
      marginBottom: '24px'
    }}>
      
      {/* Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div>
          <Label icon={<User size={14} />} text="Employee Name" />
          <input 
            type="text" 
            name="candidateName" 
            value={formData.candidateName} 
            onChange={onChange}
            placeholder="John Doe"
            style={inputStyle}
          />
        </div>
        <div>
          <Label icon={<Briefcase size={14} />} text="Designation" />
          <input 
            type="text" 
            name="role" 
            value={formData.role} 
            onChange={onChange}
            placeholder="Software Engineer"
            style={inputStyle}
          />
        </div>
      </div>

      {/* Row 2 */}
      <div style={{ marginBottom: '20px' }}>
        <Label icon={<MapPin size={14} />} text="Job Location" />
        <input 
          type="text" 
          name="jobLocation" 
          value={formData.jobLocation || ''} 
          onChange={onChange}
          placeholder="Hyderabad, Telangana, India"
          style={inputStyle}
        />
      </div>

      {/* Row 3 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div>
          <Label icon={<Calendar size={14} />} text="Offer Date" />
          <input 
            type="text" 
            name="date" 
            value={formData.date} 
            onChange={onChange}
            placeholder="24-03-2026"
            style={inputStyle}
          />
        </div>
        <div>
          <Label icon={<Calendar size={14} />} text="Joining Date" />
          <input 
            type="text" 
            name="joinDate" 
            value={formData.joinDate} 
            onChange={onChange}
            placeholder="24-03-2026"
            style={inputStyle}
          />
        </div>
      </div>

      {/* Row 4 */}
      <div style={{ marginBottom: '20px' }}>
        <Label icon={<MapPin size={14} />} text="Residential Address" />
        <textarea 
          name="address" 
          value={formData.address} 
          onChange={onChange}
          placeholder="Full address of the employee"
          rows={3}
          style={{ ...inputStyle, resize: 'vertical' }}
        />
      </div>

      <hr style={{ margin: '24px 0', border: 'none', borderTop: '1px solid #e2e8f0' }} />

      {/* Extra Fields that weren't inside the exact Mockup but are needed */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div>
          <Label icon={<Clock size={14} />} text="Joining Time" />
          <input type="text" name="joinTime" value={formData.joinTime} onChange={onChange} style={inputStyle} />
        </div>
        <div>
          <Label icon={<Calendar size={14} />} text="Offer Expiry Date" />
          <input type="text" name="offerExpiryDate" value={formData.offerExpiryDate} onChange={onChange} style={inputStyle} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
        <div>
          <Label icon={<ShieldAlert size={14} />} text="Probation Start Date" />
          <input type="text" name="probationStart" value={formData.probationStart} onChange={onChange} style={inputStyle} />
        </div>
        <div>
          <Label icon={<ShieldAlert size={14} />} text="Probation End Date" />
          <input type="text" name="probationEnd" value={formData.probationEnd} onChange={onChange} style={inputStyle} />
        </div>
      </div>

      <div>
        <Label icon={<User size={14} />} text="HR Manager Name" />
        <input type="text" name="hrName" value={formData.hrName || ''} onChange={onChange} placeholder="Enter HR Manager Name" style={inputStyle} />
      </div>

    </div>
  );
};
