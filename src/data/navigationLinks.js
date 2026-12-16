const university = 'https://web.uettaxila.edu.pk'

export const utilityLinks = [
  { label: 'AMSYS', href: 'https://amsys.uettaxila.edu.pk/' },
  { label: 'ERP', href: 'https://erp.uettaxila.edu.pk/' },
  { label: 'Software', href: 'https://aka.ms/devtoolsforteaching' },
  { label: 'Help', href: 'https://helpdesk.uettaxila.edu.pk/' },
  { label: 'Mail', href: 'https://outlook.office.com/mail/' },
  { label: 'IT Services', href: `${university}/ITservices` },
  { label: 'Alumni', href: `${university}/Alumni/Index` },
  { label: 'Library iPortal', href: 'https://library-koha.uettaxila.edu.pk/' },
]

// Heading links use only destinations verified from official UET navigation.
// A null href renders an accessible, non-clickable menu heading.
export const mainLinks = [
  { label: 'Home', href: `${university}/` },
  { label: 'About', href: `${university}/AboutUs` },
  { label: 'Admissions', href: `${university}/pgadmissions/`, active: true, children: [
    { label: 'Undergraduate programs', href: `${university}/UGprogram.aspx` },
    { label: 'Graduate / postgraduate programs', href: `${university}/PGprogram.aspx` },
  ] },
  { label: 'Academics', href: `${university}/Departments.aspx`, children: [
    { label: 'Departments', href: `${university}/Departments.aspx` },
  ] },
  { label: 'Research', href: `${university}/ORIC.aspx` },
  { label: 'Students', href: `${university}/DuesSection.aspx`, children: [
    { label: 'Dues and financial aid', href: `${university}/DuesSection.aspx` },
    { label: 'Scholarships', href: `${university}/ScholarshipsNotices.aspx` },
  ] },
  { label: 'Advertisements', href: `${university}/OR/postsVacant.asp` },
  { label: 'Projects', href: null },
  { label: 'Main Sites', href: null, children: [
    { label: 'Registrar Office', href: `${university}/OR/index.asp?pageLink=link_A` },
    { label: 'Quality Enhancement Cell', href: `${university}/qec/aboutQEC.htm` },
    { label: 'Building and Works', href: `${university}/BWD/index.asp` },
    { label: 'Planning and Development', href: `${university}/PDD/index.asp` },
  ] },
  { label: 'Examinations', href: `${university}/Examinations.aspx` },
  { label: 'Contact', href: `${university}/ContactUs.aspx`, children: [
    { label: 'Telephone directory', href: `${university}/TelephoneDirectory.aspx` },
  ] },
  { label: 'RTI', href: `${university}/RTI` },
  { label: 'Downloads', href: `${university}/Home/Downloads` },
]
