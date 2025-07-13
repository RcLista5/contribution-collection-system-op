'use client';

import '../css/card.css';

import type { IContributorCard } from 'src/types/contributor';

import html2canvas from 'html2canvas';
import { QRCodeSVG } from 'qrcode.react';

import { Card, Grid, Stack, Button, CardContent } from '@mui/material';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

type Props = {
  carnetData: IContributorCard;
};

export function ContributorCardView({ carnetData }: Props) {
  console.log('ContributorCardView', carnetData);
  // const [photoFile, setPhotoFile] = useState<File>(new File([], ''));
  // const [loadingPhoto, setLoadingPhoto] = useState<boolean>(!!carnetData?.photo_url);

  const AffiliationYear = () => {
    const numeros = carnetData?.affiliation_year
      ? carnetData.affiliation_year.toString().split('')
      : ['-', '-', '-', '-'];
    return (
      <div className="numero-container">
        {numeros.map((numero, index) => (
          <span
            key={index}
            className="numero-item"
          >
            {numero}
          </span>
        ))}
      </div>
    );
  };

  const DataQRCode = ({ code, name, id, size = 80 }: any) => {
    const qrValue = `Código: ${code}\nNombre: ${name}\nId : ${id}`;
    return (
      <QRCodeSVG
        value={qrValue}
        size={size}
        fgColor="#003561"
        level="H"
      />
    );
  };
  // Parte frontal del carnet
  const CarnetFront = () => (
    <div
      id="carnet-front"
      style={{
        position: 'relative',
        width: '600px',
        height: '382px',
        backgroundImage: `url("/assets/carnet/carnet-front.png")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        fontFamily: 'Arial, sans-serif',
        padding: '30px',
        margin: '20px auto',
      }}
    >
      {/* Foto */}
      <img
        src={carnetData?.photo_url}
        alt="Foto"
        style={{
          position: 'absolute',
          top: '25px',
          left: '36px',
          width: '144.5px',
          height: '187px',
          objectFit: 'cover',
        }}
      />
      {/* Nombre OP */}
      <div
        style={{ top: '36px', left: '265px' }}
        className="name-op"
      >
        {carnetData?.name_op}
      </div>
      {/* Ciudad */}
      <div
        style={{ top: '147px', left: '203px' }}
        className="city"
      >
        Ciudad: {carnetData?.city}
      </div>
      {/* Fecha nacimiento */}
      <div
        style={{ top: '186px', left: '203px' }}
        className="birth-date"
      >
        Fecha nacimiento: {carnetData?.birth_date}
      </div>
      {/* Año */}
      <div style={{ position: 'absolute', top: '121px', left: '490px' }}>
        <AffiliationYear />
      </div>
      {/* Nombre */}
      <div
        style={{ top: '225px', left: '34px' }}
        className="name"
      >
        <strong> {carnetData?.name}</strong>
      </div>
      {/* Tipo */}
      <div
        style={{ top: '275px', left: '34px' }}
        className="type"
      >
        <strong>{carnetData?.type}</strong>
      </div>
      {/* Cédula */}
      <div
        style={{
          position: 'absolute',
          top: '325px',
          left: '35px',
          border: 'solid 1px',
          minWidth: '145px',
          textAlign: 'center',
          fontSize: '18px',
          color: '#003561',
        }}
      >
        ID: {carnetData?.dni}
      </div>
      {/* Firma presidente */}
      <img
        src={carnetData?.president_signature_url}
        alt="Firma"
        style={{
          position: 'absolute',
          top: '240px',
          left: '235px',
          width: '215px',
          height: '100px',
          objectFit: 'contain',
          borderRadius: '4px',
          border: 'solid 1px',
          minWidth: '220px',
          textAlign: 'center',
        }}
      />
      {/* Nombre presidente */}
      <div
        style={{ position: 'absolute', top: '300px', left: '216px' }}
        className="president-name"
      >
        <strong>{carnetData?.president_name}</strong>
      </div>
      {/* Cargo presidente */}
      <div
        style={{ position: 'absolute', top: '330px', left: '216px' }}
        className="president-role"
      >
        <strong>
          {carnetData?.president_position} {carnetData?.name_op}
        </strong>
      </div>
      {/* QR */}
      <div
        style={{
          position: 'absolute',
          top: '290px',
          left: '505px',
          fontSize: '18px',
          textTransform: 'uppercase',
          color: '#003561',
        }}
      >
        <DataQRCode
          code={carnetData?.code}
          name={carnetData?.name}
          id={carnetData?.dni}
        />
      </div>
    </div>
  );

  // Parte posterior del carnet
  const CarnetBack = () => (
    <div
      id="carnet-back"
      style={{
        position: 'relative',
        width: '600px',
        height: '382px',
        backgroundImage: `url("/assets/carnet/carnet-back.png")`,
        backgroundSize: 'cover',
        backgroundColor: '#fdfdfd',
        border: '1px solid #ccc',
        fontFamily: 'Arial, sans-serif',
        padding: '30px',
        margin: '20px auto',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '103px',
          left: '58px',
          color: '#003561',
          fontSize: '18px',
          lineHeight: '1.3',
          maxWidth: '505px',
          fontFamily: 'Chau Philomene One',
        }}
      >
        <p>Este carnet es personal e intransferible.</p>
      </div>
      <div
        style={{
          position: 'absolute',
          top: '125px',
          left: '58px',
          textAlign: 'justify',
          color: '#003561',
          fontSize: '18px',
          lineHeight: '1.3',
          maxWidth: '505px',
          fontFamily: 'Chau Philomene One',
        }}
      >
        <p>{carnetData?.text_back_one}</p>
      </div>
      <div
        style={{
          position: 'absolute',
          top: '173px',
          left: '58px',
          textAlign: 'left',
          color: '#003561',
          fontSize: '18px',
          lineHeight: '1.3',
          maxWidth: '505px',
          fontFamily: 'Chau Philomene One',
        }}
      >
        <p>{carnetData?.text_back_two}</p>
      </div>
      <div
        style={{
          position: 'absolute',
          top: '245px',
          left: '58px',
          textAlign: 'center',
          color: '#003561',
          fontSize: '16px',
          lineHeight: '1.3',
          maxWidth: '505px',
          fontFamily: 'Chau Philomene One',
        }}
      >
        <p>{carnetData?.text_back_three}</p>
      </div>
    </div>
  );

  // Exportar PDF con ambas caras
  // const exportToPDF = async () => {
  //   const carnetFront = document.getElementById('carnet');
  //   const carnetBack = document.getElementById('carnet-back');

  //   if (carnetFront && carnetBack) {
  //     const pdf = new jsPDF({
  //       orientation: 'landscape',
  //       unit: 'pt',
  //       format: [600, 350],
  //     });

  //     const canvasFront = await html2canvas(carnetFront, { scale: 2 });
  //     const imgFront = canvasFront.toDataURL('image/png');
  //     pdf.addImage(imgFront, 'PNG', 0, 0, 600, 350);

  //     pdf.addPage();

  //     const canvasBack = await html2canvas(carnetBack, { scale: 2 });
  //     const imgBack = canvasBack.toDataURL('image/png');
  //     pdf.addImage(imgBack, 'PNG', 0, 0, 600, 350);

  //     pdf.save('carnet.pdf');
  //   }
  // };

  // Exportar solo la parte frontal como PNG
  const exportToImageFront = () => {
    const element = document.getElementById('carnet-front');
    if (element) {
      html2canvas(element, {
        scale: 0.54,
        logging: false,
        useCORS: true,
        allowTaint: true,
      }).then((canvas) => {
        const link = document.createElement('a');
        link.download = 'carnetFront.png';
        link.href = canvas.toDataURL();
        link.click();
      });
    }
  };
  const exportToImageBack = () => {
    const element = document.getElementById('carnet-back');
    if (element) {
      html2canvas(element, {
        scale: 0.54,
        logging: false,
        useCORS: true,
        allowTaint: true,
      }).then((canvas) => {
        const link = document.createElement('a');
        link.download = 'carnetBack.png';
        link.href = canvas.toDataURL();
        link.click();
      });
    }
  };

  // const exportToPDF = () => {
  //   const element = document.getElementById('carnet');

  //   if (element) {
  //     html2canvas(element, { scale: window.devicePixelRatio }).then((canvas) => {
  //       const imgData = canvas.toDataURL('image/png');
  //       const pdf = new jsPDF({
  //         orientation: 'landscape',
  //         unit: 'pt',
  //         format: [canvas.width, canvas.height],
  //       });
  //       const pageWidth = pdf.internal.pageSize.getWidth();
  //       const pageHeight = pdf.internal.pageSize.getHeight();
  //       pdf.addImage(imgData, 'PNG', 0, 0, pageWidth, pageHeight);
  //       pdf.save('carnet.pdf');
  //     });
  //   }
  // };

  // useEffect(() => {
  //   const fetchPhoto = async () => {
  //     if (carnetData?.photo_url) {
  //       try {
  //         const response = await fetch(carnetData?.photo_url);
  //         const blob = await response.blob();

  //         if (blob.size > 0) {
  //           const filename = carnetData?.photo_url.split('/').pop() ?? 'photo.png';
  //           const file = new File([blob], filename, { type: blob.type });
  //           setPhotoFile(file);
  //         } else {
  //           console.warn('⚠️ Imagen vacía. Blob size = 0.');
  //         }
  //       } catch (error) {
  //         console.error('🚨 Error al cargar imagen:', error);
  //       } finally {
  //         setLoadingPhoto(false);
  //       }
  //     } else {
  //       setLoadingPhoto(false);
  //     }
  //   };

  //   fetchPhoto();
  // }, [carnetData?.photo_url]);

  // const initialValues = useMemo<IEditContributorItem>(
  //   () => ({
  //     carnetData_id: carnetData?.carnetData_id ?? 0,
  //     carnetData_number: carnetData?.carnetData_number ?? '',
  //     photo: photoFile,
  //     carnetData_dni: carnetData?.carnetData_dni ?? '',
  //     carnetData_type_id: carnetData?.carnetData_type_id ?? 0,
  //     affiliation_year: carnetData?.affiliation_year ?? 0,
  //     birth_date: carnetData?.birth_date ?? '',
  //     residence_country_id: carnetData?.residence_country_id ?? 0,
  //     residence_province_id: carnetData?.residence_province_id ?? 0,
  //     residence_county_id: carnetData?.residence_county_id ?? 0,
  //     birth_country_id: carnetData?.birth_country_id ?? 0,
  //     birth_province_id: carnetData?.birth_province_id ?? 0,
  //     birth_county_id: carnetData?.birth_county_id ?? 0,
  //     first_name: carnetData?.first_name ?? '',
  //     middle_name: carnetData?.middle_name ?? '',
  //     last_name: carnetData?.last_name ?? '',
  //     second_last_name: carnetData?.second_last_name ?? '',
  //     address: carnetData?.address ?? '',
  //     phone_number: carnetData?.phone_number ?? '',
  //     mobile_number: carnetData?.mobile_number ?? '',
  //     email: carnetData?.email ?? '',
  //     user_id: carnetData?.user_id ?? '',
  //     created_at: carnetData?.created_at ?? '',
  //     updated_at: carnetData?.updated_at ?? '',
  //   }),
  //   [carnetData, photoFile]
  // );

  // Mostrar Skeleton mientras carga la imagen
  // if (loadingPhoto) {
  //   return (
  //     <DashboardContent>
  //       <Box sx={{ mb: 3 }}>
  //         <Skeleton
  //           variant="text"
  //           width={300}
  //           height={40}
  //         />
  //         <Skeleton
  //           variant="rectangular"
  //           height={300}
  //         />
  //       </Box>
  //       <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
  //         <CircularProgress />
  //       </Box>
  //     </DashboardContent>
  //   );
  // }

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Editar"
        backHref={paths.dashboard.contributor.root}
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Aportantes', href: paths.dashboard.contributor.root },
          { name: carnetData?.name },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      {/* <ContributorCreateEditForm currentContributor={initialValues!} /> */}
      {/* <div>
        <p>
          <strong>Ciudad:</strong> {carnetData?.city}
        </p>
        <p>
          <strong>Nombre:</strong> {carnetData?.name}
        </p>
        <p>
          <strong>DNI:</strong> {carnetData?.dni}
        </p>
        <p>
          <strong>Código:</strong> {carnetData?.code}
        </p>
        <p>
          <strong>Fecha de nacimiento:</strong> {carnetData?.birth_date}
        </p>
        <p>
          <strong>Tipo:</strong> {carnetData?.type}
        </p>
        <p>
          <strong>Organización:</strong> {carnetData?.name_op}
        </p>
        <p>
          <strong>Presidente:</strong> {carnetData?.president_name}
        </p>
        <p>
          <strong>Cargo:</strong> {carnetData?.president_position}
        </p>
        {carnetData?.photo_url && (
          <img
            src={carnetData?.photo_url}
            alt="Foto aportante"
          />
        )}
        {carnetData?.president_signature_url && (
          <img
            src={carnetData?.president_signature_url}
            alt="Firma presidente"
          />
        )}
      </div> */}

      <Stack spacing={4}>
        <Card>
          <CardContent>
            <Grid
              container
              spacing={2}
            >
              <div style={{ textAlign: 'center' }}>
                <CarnetFront />
                <Button
                  onClick={exportToImageFront}
                  variant="outlined"
                  color="primary"
                >
                  Descargar PNG (frontal)
                </Button>

                <CarnetBack />
                <div style={{ marginTop: '20px' }}>
                  {/* <Button
                    onClick={exportToPDF}
                    variant="contained"
                    color="primary"
                    style={{ marginRight: '10px' }}
                  >
                    Descargar PDF con ambas caras
                  </Button> */}
                  <Button
                    onClick={exportToImageBack}
                    variant="outlined"
                    color="secondary"
                  >
                    Descargar PNG (posterior)
                  </Button>
                </div>
              </div>
            </Grid>
          </CardContent>
        </Card>
        <Stack
          direction={{
            xs: 'column',
            sm: 'row',
          }}
          flexWrap="wrap"
          spacing={3}
          sx={{ p: 3 }}
        >
          {/* <Button
            type="submit"
            variant="contained"
            color="primary"
          >
            Guardar
          </Button> */}
        </Stack>
      </Stack>
      {/* <Button onClick={exportToImageFront}>Descargar PNG</Button> */}
      {/* <Button onClick={exportToPDF}>Descargar PDF</Button> */}
    </DashboardContent>
  );
}
