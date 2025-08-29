import type { ReportsPDFComplete } from 'src/types/report-contributor-role';

import {
  Document,
  Font,
  Image,
  Page,
  PDFDownloadLink,
  PDFViewer,
  StyleSheet,
  Text,
  View,
} from '@react-pdf/renderer';
import { useMemo } from 'react';

import { CircularProgress, IconButton, Tooltip } from '@mui/material';

import { fCurrency } from 'src/utils/format-number';
import { fDate } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';

type Props = {
  contributors: ReportsPDFComplete;
};

Font.register({
  family: 'Roboto',
  fonts: [{ src: '/fonts/Roboto-Regular.ttf' }, { src: '/fonts/Roboto-Bold.ttf' }],
});

export function ContributorRolePDFDocument({ contributors }: Props) {
  const styles = useMemo(
    () =>
      StyleSheet.create({
        page: {
          fontSize: 8,
          fontFamily: 'Roboto',
          backgroundColor: '#ffffffc0',
          padding: 15,
          flexDirection: 'column',
          alignItems: 'center',
        },
        header: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
          width: '100%',
        },
        logo: { width: 40, height: 40 },
        titleBox: { flex: 1, textAlign: 'center' },
        title: { fontSize: 14, fontWeight: 700, marginBottom: 2 },
        subtitle: { fontSize: 10, fontWeight: 500 },
        info: { marginBottom: 10, textAlign: 'center', width: '100%' },
        label: { fontWeight: 700 },
        table: {
          display: 'flex',
          flexDirection: 'column',
          width: 750,
          marginTop: 8,
          alignSelf: 'center',
          border: '1px solid #ccc',
          flexShrink: 0,
        },
        tableRow: {
          flexDirection: 'row',
          width: '100%',
          height: 25,
          flexShrink: 0,
          flexGrow: 0,
        },
        tableHeader: {
          backgroundColor: '#eee',
          flexDirection: 'row',
          height: 25,
          alignItems: 'center',
          flexShrink: 0,
        },
        th: {
          fontWeight: 700,
          padding: 3,
          border: '1px solid #ccc',
          fontSize: 7,
          textAlign: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          wordWrap: 'break-word',
        },
        td: {
          padding: 3,
          border: '1px solid #ccc',
          fontSize: 7,
          textAlign: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          wordWrap: 'break-word',
        },
        aporteTitle: { fontWeight: 700, marginTop: 10, marginBottom: 2, textAlign: 'center' },
        footer: {
          position: 'absolute',
          bottom: 10,
          left: 15,
          right: 15,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid #ccc',
          paddingTop: 8,
        },
        footerLeft: {
          flexDirection: 'column',
          alignItems: 'flex-start',
        },
        footerCenter: {
          flexDirection: 'column',
          alignItems: 'center',
          flex: 1,
        },
        footerRight: {
          flexDirection: 'column',
          alignItems: 'flex-end',
        },
        footerText: { fontSize: 6, color: '#666' },
        qrCode: { width: 50, height: 50 },
      }),
    []
  );

  // Header
  const renderHeader = () => (
    <View style={styles.header}>
      <Image
        src="/logo/logo-single.png"
        style={styles.logo}
      />
      <View style={styles.titleBox}>
        <Text style={styles.title}>
          {process.env.NEXT_PUBLIC_ORG_NAME || 'REVOLUCION CIUDADANA'}
        </Text>
        <Text style={styles.subtitle}>REPORTE DE APORTANTES POR CARGO</Text>
      </View>
      <Image
        src="/logo/rc5.png"
        style={styles.logo}
      />
    </View>
  );

  // Tabla de aportantes y detalle de aportes
  const renderTable = () => (
    <>
      {/* Info de búsqueda */}
      <View style={styles.info}>
        <Text>
          <Text style={styles.label}>Institución: </Text>
          {contributors?.contributors?.length > 0
            ? contributors.contributors[0].institution || '-'
            : '-'}
        </Text>
        <Text>
          <Text style={styles.label}>Cargo: </Text>
          {contributors?.filters.role_name || '-'}
        </Text>
        <Text>
          <Text style={styles.label}>Desde: </Text>
          {contributors?.filters.start_date}
        </Text>
        <Text>
          <Text style={styles.label}>Hasta: </Text>
          {contributors?.filters.end_date}
        </Text>
        <Text>
          <Text style={styles.label}>Total de aportantes: </Text>
          {contributors?.contributors?.length || 0}
        </Text>
      </View>

      {/* Tabla de aportantes */}
      <View style={styles.table}>
        <View
          style={[styles.tableRow, styles.tableHeader]}
          fixed
        >
          <Text style={[styles.th, { width: 35, minWidth: 35, maxWidth: 35 }]}>#</Text>
          <Text style={[styles.th, { width: 70, minWidth: 70, maxWidth: 70 }]}>Nro</Text>
          <Text style={[styles.th, { width: 180, minWidth: 180, maxWidth: 180 }]}>Nombres</Text>
          <Text style={[styles.th, { width: 90, minWidth: 90, maxWidth: 90 }]}>Cédula</Text>
          <Text style={[styles.th, { width: 90, minWidth: 90, maxWidth: 90 }]}>Teléfono</Text>
          <Text style={[styles.th, { width: 110, minWidth: 110, maxWidth: 110 }]}>
            Total Aportes
          </Text>
          <Text style={[styles.th, { width: 70, minWidth: 70, maxWidth: 70 }]}>Cantidad</Text>
          <Text style={[styles.th, { width: 105, minWidth: 105, maxWidth: 105 }]}>Afiliación</Text>
        </View>
        {contributors?.contributors?.map((c, idx) => (
          <View
            key={c.contributor_id}
            style={styles.tableRow}
          >
            <Text style={[styles.td, { width: 35, minWidth: 35, maxWidth: 35 }]}>{idx + 1}</Text>
            <Text style={[styles.td, { width: 70, minWidth: 70, maxWidth: 70 }]}>
              {c.contributor_number}
            </Text>
            <Text style={[styles.td, { width: 180, minWidth: 180, maxWidth: 180 }]}>
              {c.full_name}
            </Text>
            <Text style={[styles.td, { width: 90, minWidth: 90, maxWidth: 90 }]}>{c.dni}</Text>
            <Text style={[styles.td, { width: 90, minWidth: 90, maxWidth: 90 }]}>
              {c.mobile_number}
            </Text>
            <Text style={[styles.td, { width: 110, minWidth: 110, maxWidth: 110 }]}>
              {fCurrency(c.aportes?.reduce((sum, a) => sum + a.contribution_amount, 0) || 0)}
            </Text>
            <Text style={[styles.td, { width: 70, minWidth: 70, maxWidth: 70 }]}>
              {c.aportes?.length || 0}
            </Text>
            <Text style={[styles.td, { width: 105, minWidth: 105, maxWidth: 105 }]}>
              {c.affiliation_date ? fDate(c.affiliation_date) : '-'}
            </Text>
          </View>
        )) || []}
      </View>
    </>
  );

  const renderFooter = () => {
    const uniqueCode = `RC-${contributors?.filters.role_id}-${contributors?.generatedAt?.replace(/[^\d]/g, '').slice(-8)}`;

    const qrData = `Reporte: ${contributors?.filters.role_name}\nPeriodo: ${contributors?.filters.start_date} - ${contributors?.filters.end_date}\nCódigo: ${uniqueCode}\nGenerado: ${contributors?.generatedAt}\nDesarrollado por: Splender Code\nhttps://www.splendercode.com/`;
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrData)}`;

    return (
      <View style={styles.footer}>
        <View style={styles.footerLeft}>
          <Text style={styles.footerText}>Fecha de generación:</Text>
          <Text style={styles.footerText}>{contributors?.generatedAt}</Text>
          <Text style={styles.footerText}>Código: {uniqueCode}</Text>
        </View>

        <View style={styles.footerRight}>
          <Image
            src={qrUrl}
            style={styles.qrCode}
          />
          <Text style={styles.footerText}>Escanea para verificar</Text>
        </View>
      </View>
    );
  };

  return (
    <Document>
      <Page
        size="A4"
        orientation="landscape"
        style={styles.page}
      >
        {renderHeader()}
        {renderTable()}
        {renderFooter()}
      </Page>
    </Document>
  );
}

export function ReportPDFDownload({ contributors }: Readonly<Props>) {
  const uniqueCode = `RC-${contributors?.filters.role_id}-${contributors?.generatedAt
    ?.replace(/[^\d]/g, '')
    .slice(-8)}`;
  const roleName = contributors?.filters.role_name?.replace(/[^a-zA-Z0-9]/g, '-') || 'Cargo';
  const fileName = `Reporte-Aportantes-${roleName}-${uniqueCode}.pdf`;

  // 1️⃣  Memoiza el documento para que sólo se vuelva a crear cuando cambian datos
  const pdfDocument = useMemo(
    () => <ContributorRolePDFDocument contributors={contributors} />,
    [contributors]
  );

  // 2️⃣  Crea una clave única ligada al contenido (o al nombre del archivo)
  const downloadKey = useMemo(
    () => `${fileName}-${contributors?.contributors?.length || 0}`,
    [fileName, contributors]
  );

  const renderButton = (loading: boolean) => (
    <Tooltip title="Descargar PDF">
      <IconButton>
        {loading ? (
          <CircularProgress
            size={24}
            color="inherit"
          />
        ) : (
          <Iconify icon="eva:cloud-download-fill" />
        )}
      </IconButton>
    </Tooltip>
  );

  return (
    <PDFDownloadLink
      key={downloadKey}
      document={pdfDocument}
      fileName={fileName}
      style={{ textDecoration: 'none' }}
    >
      {({ loading }) => renderButton(loading)}
    </PDFDownloadLink>
  );
}

// ----------------------------------------------------------------------

export function ReportPDFViewer({ contributors }: Readonly<Props>) {
  return (
    <PDFViewer
      width="100%"
      height="100%"
      style={{ border: 'none' }}
    >
      <ContributorRolePDFDocument contributors={contributors} />
    </PDFViewer>
  );
}

// ----------------------------------------------------------------------
