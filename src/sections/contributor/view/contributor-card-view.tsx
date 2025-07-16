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
  // console.log('ContributorCardView', carnetData);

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
        border: '1px solid #ccc',
      }}
    >
      {/* Foto */}
      <img
        src={carnetData?.photo_url || '/assets/illustrations/avatar.png'}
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
          // border: 'solid 1px',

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
        margin: '40px 20px auto',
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

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Carnetización"
        backHref={paths.dashboard.contributor.root}
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Aportantes', href: paths.dashboard.contributor.root },
          { name: carnetData?.name },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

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
                  <Button
                    onClick={exportToImageBack}
                    variant="outlined"
                    color="primary"
                  >
                    Descargar PNG (posterior)
                  </Button>
                </div>
              </div>
            </Grid>
          </CardContent>
        </Card>
      </Stack>
    </DashboardContent>
  );
}
