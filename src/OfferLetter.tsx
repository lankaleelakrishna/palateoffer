import React from 'react';
import logoImage from './assets/Logo/logoes.jpeg';

export interface OfferData {
  date: string;
  candidateName: string;
  address: string;
  role: string;
  jobLocation?: string;
  joinDate: string;
  joinTime: string;
  offerExpiryDate: string;
  ctc: number;
  probationStart: string;
  probationEnd: string;
  basic: number;
  hra: number;
  conveyance?: number;
  special: number;
  pf: number;
  pt: number;
  others?: number;
  othersName?: string;
  hrName?: string;
  customComponents?: { id: string; name: string; type: 'EARNING' | 'DEDUCTION'; annual: number }[];
}

const formatCurrency = (num: number) => {
  return num.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 0 });
};

const Header = () => (
  <div className="letter-header">
    <div className="logo-left">
      <img src={logoImage} alt="FooDeeZ Logo" style={{ width: '280px', height: 'auto', objectFit: 'contain' }} />
    </div>
    <div className="logo-right">
      <h2>PALATE NETWORK<br/>PRIVATE LIMITED</h2>
    </div>
  </div>
);

const MapIcon = () => (
  <svg width="14" height="16" viewBox="0 0 384 512" fill="black">
    <path d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"/>
  </svg>
);

const EnvelopeIcon = () => (
  <svg width="18" height="14" viewBox="0 0 512 512" fill="black">
    <path d="M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48H48zM0 176V384c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V176L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"/>
  </svg>
);

const Footer = () => (
  <div className="footer">
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <MapIcon /> 5th Floor, LR Towers, Ayyappa Society, Madhapur, Hyderabad - 500081
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <EnvelopeIcon /> contact@palatenetworks.in
    </div>
  </div>
);

export const OfferLetter: React.FC<{ data: OfferData }> = ({ data }) => {
  const { 
    date, candidateName, address, role, jobLocation, joinDate, joinTime, offerExpiryDate, ctc, 
    probationStart, probationEnd,
    basic, hra, conveyance = 0, special, pf, pt, others = 0, othersName = 'Others', hrName = '', customComponents = []
  } = data;

  let totalDeductions = pf + pt + (others || 0);
  let customEarnings = 0;
  customComponents.forEach(c => {
    if (c.type === 'DEDUCTION') {
      totalDeductions += c.annual;
    } else if (c.type === 'EARNING') {
      customEarnings += c.annual;
    }
  });

  const netPay = ctc + customEarnings - totalDeductions;

  return (
    <>
      {/* PAGE 1 */}
      <div className="a4-page">
        <Header />
        
        <div className="page-title">EMPLOYMENT OFFER LETTER</div>
        
        <div className="date-address">
          <div><strong>Date: {date}</strong></div>
          <div style={{ whiteSpace: 'pre-line' }}>Address: {address}</div>
        </div>

        <div className="salutation">Dear <strong>{candidateName}</strong>,</div>

        <ul className="clauses">
          <li>
            Appointment and Joining With reference to your application and subsequent interviews with us, on behalf of <strong>Palate Networks Private Limited</strong> (hereby "the Company"), we are pleased to offer you a position as <strong>{role}</strong> subject to the terms and contingencies set forth below. You are tentatively scheduled to join us on <strong>{joinDate}, at {joinTime}</strong>. This offer of employment will remain open until <strong>{offerExpiryDate}</strong>, unless rescinded or modified earlier. If you do decide to accept this offer of employment, please sign this letter, and return it to us as soon as possible.
          </li>
          <li>
            Remuneration and Salary Review The Total Gross Remuneration payable by the Company to you per annum is capped at <strong>Rs. {formatCurrency(ctc)}</strong>. All payments towards Salary and any other emoluments which you may be entitled to will be payable monthly by cheque or by transfer from the company\'s Account on or before 5th of every month. The Company however shall be entitled to deduct Taxes, if any, under the Laws in India with regard to payments to be made to you and shall furnish you necessary Certificates evidencing such deduction. Your salary will be reviewed annually, and will be subject to, and on the basis of, effective performance and results. The details of the salary break up is furnished as Annexure "A".
          </li>
          <li>
            Transfer and Work Model Your initial posting will be at Hyderabad, Telangana, India. However, your services are liable to be transferred in India or abroad, at the sole discretion of Management,in such other capacity as the company may determine,to Offices /Departments of the Company or of associate companies/group companies whether existing or to be set up, anywhere in India or abroad to any department / section, location, at any place in India or abroad, whether existing today or which may come up in future. Additionally, please note that the employee work model (Remote/Hybrid/In Person) can be subject to modification. In such a case, you will be governed by the terms and conditions of the service applicable, as communicated to you in writing at the point of time.
          </li>
          <li>
            Probation and Termination You will be on probation for a period of Three months from <strong>{probationStart} - {probationEnd}</strong>. However, in case of termination, involving matters of, low performance, moral turpitude, non-compliance with organizational policies and any other acts subversive of discipline /conduct, any acts detrimental to organization, the employer reserves the right for termination with simple notice (without compensation) and will be binding on the employee. In case of conflict of interests or difference of opinion regarding terms and conditions as mentioned, the same will be subject to jurisdiction of Hyderabad, India. Provisions in clause 4 shall also apply as stated below:
          </li>
        </ul>

        <Footer />
      </div>

      {/* PAGE 2 */}
      <div className="a4-page">
        <Header />
        
        <ul className="clauses">
          <li>
            Remote Work Compliance As a condition of your employment, you are required to comply fully with Palate Networks\' Remote Work Policy. This includes but is not limited to demonstrating reliability and accessibility during working hours, adhering to security protocols, and ensuring the confidentiality of company information. Failure to follow the Remote Work Policy may result in disciplinary action, up to and including termination of employment.
          </li>
          <li>
            Contractual Status and Notice Period Employment status is contingent upon the contract duration, with no default renewal or permanency. In the event that the employee\'s contract concludes, and no renewal notice is received from the client, the employee will be Separated promptly without any additional compensation. However, if the employee intends to resign before the contract\'s end, they must provide a One-month notice period. Your employment may be terminated by the company without notice or payment in lieu thereof if you commit any serious or persistent breach or non-observance of the terms or are guilty of any serious negligence or gross misconduct in connection with or affecting the business or affairs of the company so serious in nature that the terminating party could not reasonably be expected to continue the agreement for any period of time.
          </li>
          <li>
            Exclusivity of Service Your position is a whole time employee with the Company and you shall devote yourself exclusively to the business and interests of the company. You will not take up any other work for remuneration otherwise (part time or otherwise) or work in an advisory capacity, or be interested directly or indirectly (except as shareholder / debenture holder),in any other trade or business during your employment with the company, without permission in writing of the Management of the Company. You will also not seek membership of any local or public bodies without first obtaining specific permission from the Management.
          </li>
          <li>
            Confidentiality You will not, at any time, during the employment or after, without the consent of the Management disclose or divulge or make public, except on legal obligations, any information regarding the Company\'s affairs or administration or research carried out, whether the same is confided to you or becomes known to you in the course of your service or otherwise. Last pay will be released after submitting all the company assets only.
          </li>
          <li>
            Background Verification and Onboarding This offer is based on assumption that you will pass the security background check. If the background check failed, we will have to terminate your employment immediately. As part of onboarding process, you are required to submit your Aadhaar copy, Driving License copy, Passport copy, Address proof copy and copy of all educational marks certificates and provisional certificates. You will be required to execute Confidentiality Agreement, Terms and Conditions of Employment and such other documents/undertakings/agreements as may be required by the Company from time to time.
          </li>
          <li>
            Personal Gains and Gifts You shall not borrow or accept any money, gift, reward or compensation etc., for your personal gains from or otherwise place yourself under the pecuniary obligations to any person with whom you may be having official dealings.
          </li>
        </ul>

        <Footer />
      </div>

      {/* PAGE 3 */}
      <div className="a4-page">
        <Header />
        
        <ul className="clauses">
          <li>
            Intellectual Property Rights (IPR) If you conceive any new or advanced method of improving designs/ processes/ formulae/ systems, etc. in relation to the business/ operations of the Company, all such developments will be fully communicated to the company and will be, and remain, the sole right/ property of the Company. You will be required to sign an undertaking on confidentiality, trade secrets and IPR protection as per policy of the company.
          </li>
          <li>
            Conduct and Discipline Your work in the organization will be subject to the rules, regulations, policies, procedures, systems, practices and instructions (both written and oral) of the organization as laid down / framed from time to time, in relation to your responsibilities, duties, conduct, discipline and other matters. You will always adhere to responsibilities and duties attached to your employment and conduct yourself accordingly. You need to work during any of the shifts/timings as desired by the management from time to time.
          </li>
          <li>
            Retirement and Health The retirement age is 58 years. You will retire from the employment of the Company at the end of the month in which you attain 58 years of age or earlier in case you are found physically/mentally unfit to work any longer or for continued ill health as certified by the medical officer/medical practitioner nominated by the Company.
          </li>
          <li>
            Absence from Work In the event of your absence from work for more than seven days without prior written permission from your Manager, it would be assumed that you have voluntarily abandoned the services of the organization, and your services with the organization would stand severed.
          </li>
          <li>
            Company Property You shall always maintain in good condition company\'s property which may be given to you for official use during the course of the employment and shall return the same to the company immediately on relinquishment of your services failing which the cost of the same will be recovered from you, by the company.
          </li>
        </ul>

        <div style={{ marginTop: '30px', marginBottom: '30px' }}>
          Wishing you a rewarding career and welcoming you to the Palate Networks family.
        </div>

        <div style={{ marginBottom: '50px' }}>
          Sincerely,
        </div>

        <div>
          {hrName && (<>{hrName}<br/></> )}
          HR Manager<br/>
          Palate Networks
        </div>

        <Footer />
      </div>

      {/* PAGE 4 */}
      <div className="a4-page">
        <Header />
        
        <div>
          <strong>ANNEXURE 'A': Compensation & Applicable Benefits</strong><br/>
          Name: {candidateName}<br/>
          Designation: {role}<br/>
          Job Location: {jobLocation || 'Hyderabad, Telangana, India'}<br/>
          <strong>Tentative Date of Joining: {joinDate}</strong><br/>
        </div>

        <table className="salary-table">
          <thead>
            <tr>
              <th>Items</th>
              <th>Per Month (Rs.)</th>
              <th>Per Annum (Rs.)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Cost To Company (CTC)</strong></td>
              <td><strong>{formatCurrency(ctc / 12)}</strong></td>
              <td><strong>{formatCurrency(ctc)}</strong></td>
            </tr>
            <tr>
              <td><strong>Basic</strong></td>
              <td>{formatCurrency(basic / 12)}</td>
              <td>{formatCurrency(basic)}</td>
            </tr>
            <tr>
              <td><strong>House Rent Allowance</strong></td>
              <td>{formatCurrency(hra / 12)}</td>
              <td>{formatCurrency(hra)}</td>
            </tr>
            <tr>
              <td><strong>Conveyance Allowance</strong></td>
              <td>{formatCurrency(conveyance / 12)}</td>
              <td>{formatCurrency(conveyance)}</td>
            </tr>
            <tr>
              <td><strong>Special Allowance</strong></td>
              <td>{formatCurrency(special / 12)}</td>
              <td>{formatCurrency(special)}</td>
            </tr>
            <tr>
              <td><strong>Provident Fund</strong></td>
              <td>{formatCurrency(pf / 12)}</td>
              <td>{formatCurrency(pf)}</td>
            </tr>
            <tr>
              <td><strong>Professional Tax</strong></td>
              <td>{formatCurrency(pt / 12)}</td>
              <td>{formatCurrency(pt)}</td>
            </tr>
            {(othersName || others > 0) && (
              <tr>
                <td><strong>{othersName || 'Others'}</strong></td>
                <td>{formatCurrency((others || 0) / 12)}</td>
                <td>{formatCurrency(others || 0)}</td>
              </tr>
            )}
            {customComponents.map(comp => (
              <tr key={comp.id}>
                <td><strong>{comp.name}</strong></td>
                <td>{comp.type === 'DEDUCTION' ? '-' : ''}{formatCurrency(comp.annual / 12)}</td>
                <td>{comp.type === 'DEDUCTION' ? '-' : ''}{formatCurrency(comp.annual)}</td>
              </tr>
            ))}
            <tr>
              <td><strong>Net Pay (Take Home)</strong></td>
              <td><strong>{formatCurrency(netPay / 12)}</strong></td>
              <td><strong>{formatCurrency(netPay)}</strong></td>
            </tr>
          </tbody>
        </table>

        <div style={{ marginBottom: '20px' }}>
          Leave: You will be entitled to leave as per policy of the company.
        </div>

        <div style={{ marginBottom: '40px' }}>
          By signing this document, I confirm that I have understood and accept the offered compensation and benefits as detailed in this document.
        </div>

        <div style={{ marginBottom: '20px' }}>
          Employee Signature:
        </div>

        <div>
          <strong>Date:</strong>
        </div>

        <Footer />
      </div>

      {/* PAGE 5 */}
      <div className="a4-page">
        <Header />
        
        <div style={{ fontWeight: 'bold', marginBottom: '20px' }}>
          Employee Non-Disclosure Agreement
        </div>

        <ul className="clauses">
          <li>
            This Non-Disclosure Agreement ("Agreement") is made effective as of ( {date} ) ("Effective Date"), by and between Palate Networks private limited ("Company") and {candidateName} ("Employee").
          </li>
          <li>
            <strong>Non-Disclosure General</strong> The Employee acknowledges and agrees that they have been and will be exposed to Palate Networks\' confidential information and trade secrets. At all times during their employment and thereafter, they will not disclose any confidential information directly or indirectly to any person, company, firm, organization, or entity outside of Palate Networks nor use for any purpose other than their work for Palate Networks.
          </li>
          <li>
            <strong>Data Confidentiality and Privacy</strong> During the term of employment plus 5 years, the parties will hold in strictest confidence and not use or disclose confidential information to any outside individual or entity. At the time of separation with Palate Networks, the Employee agrees to delete all confidential and private data from any personal processed devices.
          </li>
          <li>
            <strong>Unauthorized Disclosure - Injunction</strong> If it appears that the Employee has disclosed or has threatened to disclose confidential information in violation of this Agreement, the Company shall be entitled to an injunction to restrain the Employee from disclosing the confidential information in whole or in part.
          </li>
          <li>
            <strong>Term and Termination</strong> The Employee acknowledges that their employment will be of indefinite duration and that either Palate Networks or the Employee will be free to terminate this employment relationship "at will" and at any time with or without cause. The terms and conditions of this Agreement shall survive termination of the Employee\'s employment.
          </li>
          <li>
            <strong>Return of Materials</strong> At the time the Employee leaves the employ of Palate Networks, they will return to Palate Networks all physical material or media containing or disclosing any Palate Networks Confidential Information or trade secrets.
          </li>
          <li>
            <strong>Law and Jurisdiction</strong> This Agreement shall be governed for all purposes by the laws of the State of Telangana only, and venue for any action arising out of this Agreement shall be properly filed in Hyderabad, Telangana.
          </li>
        </ul>

        <div className="sign-section">
          Signature of Employee:<br/>
          Name: {candidateName}
        </div>

        <Footer />
      </div>

      {/* PAGE 6 */}
      <div className="a4-page">
        <Header />
        
        <div style={{ fontWeight: 'bold', marginBottom: '20px' }}>
          Remote Work Policy Consent
        </div>

        <ul className="clauses">
          <li>
            <strong>Eligibility and Expectations</strong> Remote work is a privilege provided to team members to enhance flexibility while ensuring productivity and business continuity. Team members are expected to adhere to all company policies and procedures while working from their home or an approved remote location.
          </li>
          <li>
            <strong>Availability During Work Hours</strong> Team members must be fully available and responsive during the agreed-upon working hours. All communication from peers, clients, or supervisors must be acknowledged or responded to within 30 minutes during working hours.
          </li>
          <li>
            <strong>Workspace Requirements</strong> Team members must maintain a dedicated, distraction-free workspace with reliable internet connectivity and follow protocols to safeguard company assets and confidential information.
          </li>
          <li>
            <strong>Leaves and Notifications</strong> Planned absences must be pre-approved, and unplanned leaves must be communicated as soon as possible. Employees must set an "Out of Office" message in Microsoft Teams or other communication platforms.
          </li>
          <li>
            <strong>Acknowledgment and Consent</strong> By signing below, I confirm that I have read, understood, and agree to adhere to the Remote Work Policy in the event that I am fully onboarded with Palate Networks. I understand that failure to comply with this policy may result in disciplinary action, including termination.
          </li>
        </ul>

        <div className="sign-section" style={{ marginTop: '50px' }}>
          Name: {candidateName}<br/><br/>
          Signature:<br/><br/>
          Date:
        </div>

        <Footer />
      </div>
    </>
  );
};
