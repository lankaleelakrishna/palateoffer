import React from 'react';

export interface SalaryComponentData {
  id: string;
  name: string;
  type: 'EARNING' | 'DEDUCTION';
  annual: number;
}

interface Props {
  ctc: number;
  components: SalaryComponentData[];
  onCtcChange: (newCtc: number) => void;
  onComponentChange: (id: string, field: 'name' | 'annual' | 'type', value: string | number) => void;
  onAddComponent: () => void;
  onRemoveComponent: (id: string) => void;
}

export const SalaryCalculator: React.FC<Props> = ({ ctc, components, onCtcChange, onComponentChange, onAddComponent, onRemoveComponent }) => {
  return (
    <div style={{
      background: '#fff',
      borderRadius: '16px',
      border: '1px solid #e2e8f0',
      padding: '20px',
      fontFamily: 'Inter, sans-serif',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
    }}>
      
      {/* Top Banner */}
      <div style={{
        background: '#f0f4ff',
        borderRadius: '12px',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        <div style={{ color: '#5b21b6', fontWeight: 700, fontSize: '12px', letterSpacing: '0.5px' }}>
          ANNUAL CTC (INR)
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: '#fff',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#6d28d9',
            fontSize: '18px',
            fontWeight: 'bold',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
          }}>
            ₹
          </div>
          <input 
            type="number"
            value={ctc}
            onChange={(e) => onCtcChange(Number(e.target.value))}
            style={{
              background: 'transparent',
              border: 'none',
              fontSize: '28px',
              fontWeight: 800,
              color: '#312e81',
              width: '100%',
              outline: 'none'
            }}
          />
        </div>
      </div>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '24px 0 16px 0' }}>
        <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '16px' }}>
          Salary Components
        </div>
        <button onClick={onAddComponent} style={{
          background: '#f1f5f9',
          border: 'none',
          borderRadius: '8px',
          width: '28px',
          height: '28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#64748b',
          fontSize: '18px',
          cursor: 'pointer'
        }}>
          +
        </button>
      </div>

      {/* Components List */}
      <div style={{
        maxHeight: '400px',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        paddingRight: '8px'
      }}>
        {components.map((comp) => {
          const monthly = Math.floor(comp.annual / 12);
          const isEarning = comp.type === 'EARNING';
          
          return (
            <div key={comp.id} style={{
              border: '1px solid #f1f5f9',
              borderRadius: '12px',
              padding: '16px',
              background: '#f8fafc'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <input 
                  value={comp.name}
                  readOnly={['basic', 'hra', 'conveyance', 'special', 'pf'].includes(comp.id)}
                  onChange={(e) => onComponentChange(comp.id, 'name', e.target.value)}
                  style={{ 
                    color: '#334155', fontWeight: 600, fontSize: '15px', 
                    border: 'none', background: 'transparent', outline: 'none', width: '60%' 
                  }}
                />
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <select
                    value={comp.type}
                    disabled={['basic', 'hra', 'conveyance', 'special', 'pf'].includes(comp.id)}
                    onChange={(e) => onComponentChange(comp.id, 'type', e.target.value)}
                    style={{
                      background: isEarning ? '#dcfce7' : '#fee2e2',
                      color: isEarning ? '#166534' : '#991b1b',
                      padding: '4px 8px',
                      borderRadius: '12px',
                      fontSize: '10px',
                      fontWeight: 800,
                      letterSpacing: '0.5px',
                      border: 'none',
                      outline: 'none',
                      cursor: ['basic', 'hra', 'conveyance', 'special', 'pf'].includes(comp.id) ? 'default' : 'pointer'
                    }}
                  >
                    <option value="EARNING">EARNING</option>
                    <option value="DEDUCTION">DEDUCTION</option>
                  </select>
                  {!['basic', 'hra', 'conveyance', 'special', 'pf'].includes(comp.id) && (
                    <button 
                      onClick={() => onRemoveComponent(comp.id)}
                      style={{ border: 'none', background: 'transparent', color: '#ef4444', cursor: 'pointer', fontWeight: 'bold' }}
                    >×</button>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 700, marginBottom: '6px' }}>
                    MONTHLY
                  </div>
                  <input 
                    type="number"
                    value={monthly}
                    readOnly
                    style={{
                      width: '100%',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      padding: '10px 12px',
                      fontSize: '14px',
                      color: '#0f172a',
                      background: '#fff'
                    }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 700, marginBottom: '6px' }}>
                    ANNUAL
                  </div>
                  <input 
                    type="number"
                    value={Math.round(comp.annual)}
                    onChange={(e) => onComponentChange(comp.id, 'annual', Number(e.target.value))}
                    style={{
                      width: '100%',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      padding: '10px 12px',
                      fontSize: '14px',
                      color: '#0f172a',
                      background: '#fff'
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
