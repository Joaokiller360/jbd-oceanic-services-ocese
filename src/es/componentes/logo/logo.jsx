export default function Logo({ additionalClasses = '' }) {
  return (
    <>
      <img className={`${additionalClasses} scale-150`} src='/icon/jb-oceanic-services-ocese.svg' alt='JB OCEANIC SERVICES OCESE S.A.' />
    </>
  )
}