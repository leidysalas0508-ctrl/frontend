export default function Profile({
  nombre,
  semestre,
  programaAcademico
}: {
  nombre: string;
  semestre: number;
  programaAcademico: string;
}) {

  return (
    <div className="text-[#ffffff]">
      <h1>Nombre: {nombre}</h1>
      <h1>Semestre: {semestre}</h1>
      <h1>Pro. académico: {programaAcademico}</h1>
    </div>
  )
}