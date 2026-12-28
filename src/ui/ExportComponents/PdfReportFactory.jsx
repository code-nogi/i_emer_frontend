/* ----------------------------- */
/* IMPORTS                       */
/* ----------------------------- */
import {
  Document,
  Page,
  View,
  Text,
  Link,
  StyleSheet,
  Font,
  Svg,
  G,
  Path,
  Rect,
  Circle,
  Defs,
  ClipPath,
  LinearGradient,
  Stop,
} from "@react-pdf/renderer";
import {
  getFullName,
  getDate,
  getDateTime,
  getAttachmentUrl,
} from "../../utilities/helperfunctions.jsx";

/* ----------------------------- */
/* FONT                          */
/* ----------------------------- */
Font.register({
  family: "Poppins",
  src: "/fonts/Poppins-ExtraBold.ttf",
});
Font.registerHyphenationCallback((word) => [word]);

/* ----------------------------- */
/* STYLES                        */
/* ----------------------------- */
const styles = StyleSheet.create({
  page: {
    paddingTop: 32,
    paddingLeft: 32,
    paddingRight: 32,
    paddingBottom: 50,
    fontSize: 10,
    fontFamily: "Poppins",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 26,
    paddingBottom: 3,
    borderBottomWidth: 3,
    borderBottomColor: "#263044",
    borderBottomStyle: "solid",
  },
  footer: {
    position: "absolute",
    bottom: 20,
    left: 32,
    right: 32,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 3,
    borderTopWidth: 1,
    borderTopColor: "#263044",
    borderTopStyle: "solid",
  },
  footerText: {
    fontSize: 8,
    color: "#8a949e",
  },
  footerPageNumber: {
    position: "absolute",
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: 8,
    color: "#8a949e",
  },
  logocontainer: {
    flexDirection: "column",
    alignItems: "center",
    gap: 0.5,
  },
  typecontainer: {
    flex: 1,
    flexDirection: "column",
    gap: 3,
  },
  logo: {
    width: 60,
    height: 60,
  },
  headerText: {
    fontSize: 17,
    color: "#C51111",
  },
  type: {
    fontSize: 24,
    textAlign: "right",
  },
  title: {
    fontSize: 22,
    textAlign: "right",
    maxLines: 1,
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  section: {
    marginBottom: 20,
    paddingLeft: 10,
    borderLeftWidth: 3,
    borderLeftColor: "#263044",
    borderLeftStyle: "solid",
  },
  row: {
    flexDirection: "row",
    gap: 16,
  },
  column: {
    flex: 1,
  },
  field: {
    marginBottom: 0,
  },
  label: {
    fontSize: 12,
    color: "#8a949e",
    marginBottom: 1,
    textDecoration: "underline",
  },
  value: {
    fontSize: 12,
    color: "#263044",
  },
  listItem: {
    fontSize: 12,
    marginBottom: 2,
  },
  attachmentLink: {
    marginBottom: 2,
    color: "#263044",
  },
  subListItem: {
    marginBottom: 2,
    marginLeft: 12,
  },
  comment: {
    marginBottom: 6,
    paddingLeft: 6,
    borderLeftWidth: 1,
    borderLeftColor: "#cccccc",
    borderLeftStyle: "solid",
  },
  commentMeta: {
    fontSize: 9,
    color: "#8a949e",
    marginBottom: 2,
  },
  commentText: {
    marginBottom: 2,
  },
  table: {
    width: "100%",
  },
  tableHeaderRow: {
    flexDirection: "row",
    backgroundColor: "#263044",
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  tableHeaderCell: {
    fontSize: 9,
    color: "#ffffff",
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 3,
    paddingHorizontal: 4,
    borderBottomWidth: 0.5,
    borderBottomColor: "#cccccc",
    borderBottomStyle: "solid",
  },
  tableCell: {
    fontSize: 9,
    color: "#263044",
  },
  colTitle: { flex: 3 },
  colType: { flex: 1 },
  colAuthor: { flex: 1.5 },
  colResponsible: { flex: 1.5 },
  colCreated: { flex: 1.3 },
  colDeadline: { flex: 1.3 },
  colKnown: { flex: 1.2, textAlign: "right" },
});

/* ----------------------------- */
/* CONSTANTS                     */
/* ----------------------------- */
const TYPE_LABELS = {
  information: "Információ",
  recruitment: "Toborzás",
  vote: "Szavazás",
};

/* ----------------------------- */
/* RIPORT COMPONENTS             */
/* ----------------------------- */
const ValueField = ({ label, value }) => (
  <View style={styles.field}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value || "-"}</Text>
  </View>
);

const IemerLogo = () => (
  <Svg viewBox="0 0 100 90" style={styles.logo}>
    <Defs>
      <ClipPath id="pdf-clip-triangle">
        <Path d="M91.17,81.374l0.006-0.004l-0.139-0.24c-0.068-0.128-0.134-0.257-0.216-0.375l-37.69-65.283c-0.611-1.109-1.776-1.87-3.133-1.87c-1.47,0-2.731,0.887-3.285,2.153l-0.004-0.002L9.312,80.529l0.036,0.021c-0.505,0.618-0.82,1.397-0.82,2.257c0,1.982,1.607,3.59,3.588,3.59h0h75.767v0c1.982,0,3.589-1.607,3.589-3.589C91.472,82.297,91.362,81.814,91.17,81.374z" />
      </ClipPath>
      <LinearGradient id="pdf-sw-triangle" x1="0" y1="0" x2="0" y2="1">
        <Stop offset={0} stopColor="rgb(255,138,122)" stopOpacity={0} />
        <Stop offset={0.5} stopColor="rgb(255,138,122)" stopOpacity={1} />
        <Stop offset={1} stopColor="rgb(255,138,122)" stopOpacity={0} />
      </LinearGradient>
    </Defs>
    <G transform="translate(-10.3, -15.5) scale(1.2)">
      <G clipPath="url(#pdf-clip-triangle)">
        <Rect x={0} y={0} width={100} height={100} fill="rgb(197,17,17)" />
        <Rect
          x={0}
          y={0}
          width={100}
          height={100}
          fill="url(#pdf-sw-triangle)"
        />
      </G>
      <Circle cx={50} cy={37.4} r={5.2} fill="rgb(232,232,232)" />
      <Rect
        x={44.84}
        y={47.24}
        width={10.32}
        height={32.32}
        rx={2.1}
        fill="rgb(232,232,232)"
      />
    </G>
  </Svg>
);

const ReportHeader = ({ title, typeText }) => (
  <View style={styles.header} fixed>
    <View style={styles.logocontainer}>
      <IemerLogo />
      <Text style={styles.headerText}>I-EMER</Text>
    </View>
    <View style={styles.typecontainer}>
      <Text style={styles.type}>{typeText}</Text>
      <Text style={styles.title}>{title}</Text>
    </View>
  </View>
);

const ReportFooter = ({ currentUsername }) => (
  <View style={styles.footer} fixed>
    <Text style={styles.footerText}>{currentUsername}</Text>
    <Text
      style={styles.footerPageNumber}
      render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`}
    />
    <Text style={styles.footerText}>{getDateTime(new Date())}</Text>
  </View>
);

const TypeTopicSection = ({ document, topics }) => (
  <View style={styles.section}>
    <View style={styles.row}>
      <View style={styles.column}>
        <ValueField label="TÍPUS" value={TYPE_LABELS[document.type]} />
      </View>
      <View style={styles.column}>
        {document.type === "information" && document.topics?.length > 0 && (
          <ValueField
            label="TÉMÁK"
            value={document.topics
              .map((topicKey) => topics?.[topicKey]?.name ?? topicKey)
              .join(", ")}
          />
        )}
      </View>
    </View>
  </View>
);

const TimeDataSection = ({ document }) => (
  <View style={styles.section}>
    <View style={styles.row}>
      <View style={styles.column}>
        <ValueField label="KIADVA" value={getDateTime(document.createdAt)} />
      </View>
      <View style={styles.column}>
        <ValueField label="FRISSÍTVE" value={getDateTime(document.updatedAt)} />
      </View>
      <View style={styles.column}>
        <ValueField
          label="HATÁRIDŐ"
          value={document.deadline ? getDateTime(document.deadline) : "-"}
        />
      </View>
    </View>
  </View>
);

const AuhtorResponsibleSection = ({ document }) => (
  <View style={styles.section}>
    <View style={styles.row}>
      <View style={styles.column}>
        <ValueField
          label="SZERZŐ"
          value={getFullName(document.authorDetails, false)}
        />
      </View>
      <View style={styles.column}>
        <ValueField
          label="FELELŐS"
          value={getFullName(document.responsibleDetails, false)}
        />
      </View>
    </View>
  </View>
);

const CooperativesSection = ({ document }) => (
  <View style={styles.section}>
    <Text style={styles.label}>EGYÜTTMŰKÖDŐK</Text>
    {document.cooperativesDetails.map((cooperative) => (
      <Text key={cooperative.id} style={styles.listItem}>
        {getFullName(cooperative, false)}
      </Text>
    ))}
  </View>
);

const DescriptionSection = ({ document }) => (
  <View style={styles.section}>
    <View style={styles.row}>
      <View style={styles.column}>
        <ValueField label="SZÖVEG" value={document.description} />
      </View>
    </View>
  </View>
);

const PublicSecretSection = ({ document }) => (
  <View style={styles.section}>
    <View style={styles.row}>
      <View style={styles.column}>
        {"publicity" in document && (
          <ValueField
            label="JELENTKEZÉS/SZAVAZÁS LÁTHATÓSÁGA"
            value={document.publicity ? "Igen" : "Nem"}
          />
        )}
      </View>
      <View style={styles.column}>
        {"isSecret" in document && (
          <ValueField
            label="SZAVAZÓK LÁTHATÓSÁGA"
            value={document.isSecret ? "Nem" : "Igen"}
          />
        )}
      </View>
    </View>
  </View>
);

const KnownSection = ({ document, knownCount }) => (
  <View style={styles.section}>
    <Text style={styles.label}>
      {`MEGISMERTÉK (${knownCount} / ${document.audienceDetails.length})`}
    </Text>
    {document.audienceDetails.map((audienceMember) => {
      const checkTime = document.audience.find(
        (person) => person.id === audienceMember.id,
      )?.checkTime;
      return (
        <Text key={audienceMember.id} style={styles.listItem}>
          {`${getFullName(audienceMember, false)} - ${
            checkTime ? getDateTime(checkTime) : "nem olvasta"
          }`}
        </Text>
      );
    })}
  </View>
);

const ApplySection = ({ document, isAuthorOrResponsible = false }) => (
  <View style={styles.section}>
    <Text style={styles.label}>
      {`JELENTKEZTEK (${document.appliedForDetails?.length ?? 0})`}
    </Text>
    {document.publicity || isAuthorOrResponsible ? (
      document.appliedForDetails.map((applicant) => (
        <Text key={applicant.id} style={styles.listItem}>
          {getFullName(applicant, false)}
        </Text>
      ))
    ) : (
      <Text style={styles.listItem}>Nem nyilvános</Text>
    )}
  </View>
);

const VotingSection = ({ document, isAuthorOrResponsible = false }) => (
  <View style={styles.section} wrap={false}>
    <Text style={styles.label}>SZAVAZÁS EREDMÉNYE</Text>
    {document.optionsAndVotes.map((option) => (
      <View key={option.option} style={{ marginBottom: 6 }}>
        <Text style={styles.listItem}>
          {`${option.option} - ${option.voterDetails?.length ?? 0} szavazat`}
        </Text>
        {(isAuthorOrResponsible ||
          (document.publicity && !document.isSecret)) &&
          option.voterDetails?.map((voter) => (
            <Text key={voter.id} style={styles.subListItem}>
              {getFullName(voter, false)}
            </Text>
          ))}
      </View>
    ))}
  </View>
);

const AttachmentSection = ({ document }) => (
  <View style={styles.section} wrap={false}>
    <Text style={styles.label}>CSATOLMÁNYOK</Text>
    {document.attachments.map((attachmentPath) => (
      <Link
        key={attachmentPath}
        src={getAttachmentUrl(attachmentPath)}
        style={styles.attachmentLink}
      >
        {attachmentPath.split(/[\\/]/).pop()}
      </Link>
    ))}
  </View>
);

const CommentSection = ({ comments }) => (
  <View style={styles.section} wrap={false}>
    <Text style={styles.label}>{`HOZZÁSZÓLÁSOK (${comments.length})`}</Text>
    {comments.map((comment) => (
      <CommentItem key={comment._id} comment={comment} />
    ))}
  </View>
);

const CommentItem = ({ comment }) => (
  <View style={styles.comment}>
    <Text style={styles.commentMeta}>
      {`${getDate(comment.createdAt)} - ${getFullName(comment.commentAuthorDetails, false)}`}
    </Text>
    <Text style={styles.commentText}>
      {comment.isCancelled ? "VISSZAVONT HOZZÁSZÓLÁS!" : comment.commentText}
    </Text>
    {comment.children?.map((childComment) => (
      <CommentItem key={childComment._id} comment={childComment} />
    ))}
  </View>
);

const SummaryTableHeaderRow = () => (
  <View style={styles.tableHeaderRow} fixed>
    <Text style={[styles.tableHeaderCell, styles.colTitle]}>CÍM</Text>
    <Text style={[styles.tableHeaderCell, styles.colType]}>TÍPUS</Text>
    <Text style={[styles.tableHeaderCell, styles.colAuthor]}>SZERZŐ</Text>
    <Text style={[styles.tableHeaderCell, styles.colResponsible]}>FELELŐS</Text>
    <Text style={[styles.tableHeaderCell, styles.colCreated]}>KIADVA</Text>
    <Text style={[styles.tableHeaderCell, styles.colDeadline]}>HATÁRIDŐ</Text>
    <Text style={[styles.tableHeaderCell, styles.colKnown]}>MEGISMERTÉK</Text>
  </View>
);

const SummaryTableRow = ({ document }) => {
  const knownCount = document.audience.filter(
    (audience) => audience.checkTime,
  ).length;
  return (
    <View style={styles.tableRow} wrap={false}>
      <Text style={[styles.tableCell, styles.colTitle]}>{document.title}</Text>
      <Text style={[styles.tableCell, styles.colType]}>
        {TYPE_LABELS[document.type]}
      </Text>
      <Text style={[styles.tableCell, styles.colAuthor]}>
        {getFullName(document.authorDetails, false)}
      </Text>
      <Text style={[styles.tableCell, styles.colResponsible]}>
        {getFullName(document.responsibleDetails, false)}
      </Text>
      <Text style={[styles.tableCell, styles.colCreated]}>
        {getDate(document.createdAt)}
      </Text>
      <Text style={[styles.tableCell, styles.colDeadline]}>
        {document.deadline ? getDate(document.deadline) : "-"}
      </Text>
      <Text style={[styles.tableCell, styles.colKnown]}>
        {`${knownCount} / ${document.audienceDetails.length}`}
      </Text>
    </View>
  );
};

/* ----------------------------- */
/* REPORT TYPES                  */
/* ----------------------------- */
const FullReportPdf = ({
  document,
  topics,
  comments,
  currentUsername,
  isAuthorOrResponsible = false,
}) => {
  const knownCount = document.audience.filter(
    (audience) => audience.checkTime,
  ).length;
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <ReportHeader title={document.title} typeText="TELJES JELENTÉS" />
        <TypeTopicSection document={document} topics={topics} />
        <TimeDataSection document={document} />
        <AuhtorResponsibleSection document={document} />
        {document.cooperatives?.length > 0 && (
          <CooperativesSection document={document} />
        )}
        <DescriptionSection document={document} />
        <KnownSection document={document} knownCount={knownCount} />
        {("publicity" in document || "isSecret" in document) && (
          <PublicSecretSection document={document} />
        )}
        {document.type === "recruitment" && (
          <ApplySection
            document={document}
            isAuthorOrResponsible={isAuthorOrResponsible}
          />
        )}
        {document.type === "vote" && (
          <VotingSection
            document={document}
            isAuthorOrResponsible={isAuthorOrResponsible}
          />
        )}
        {document.attachments?.length > 0 && (
          <AttachmentSection document={document} />
        )}
        {comments?.length > 0 && <CommentSection comments={comments} />}
        <ReportFooter currentUsername={currentUsername} />
      </Page>
    </Document>
  );
};

const KnownReportPdf = ({ document, topics, currentUsername }) => {
  const knownCount = document.audience.filter(
    (audience) => audience.checkTime,
  ).length;
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <ReportHeader title={document.title} typeText="MEGISMERÉS JELENTÉS" />
        <TypeTopicSection document={document} topics={topics} />
        <KnownSection document={document} knownCount={knownCount} />
        <ReportFooter currentUsername={currentUsername} />
      </Page>
    </Document>
  );
};

const ApplyReportPdf = ({
  document,
  comments,
  currentUsername,
  isAuthorOrResponsible = false,
}) => {
  const knownCount = document.audience.filter(
    (audience) => audience.checkTime,
  ).length;
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <ReportHeader title={document.title} typeText="TOBORZÁS JELENTÉS" />
        <TimeDataSection document={document} />
        <KnownSection document={document} knownCount={knownCount} />
        {("publicity" in document || "isSecret" in document) && (
          <PublicSecretSection document={document} />
        )}
        <ApplySection
          document={document}
          isAuthorOrResponsible={isAuthorOrResponsible}
        />
        {comments?.length > 0 && <CommentSection comments={comments} />}
        <ReportFooter currentUsername={currentUsername} />
      </Page>
    </Document>
  );
};

const VotingReportPdf = ({
  document,
  comments,
  currentUsername,
  isAuthorOrResponsible = false,
}) => {
  const knownCount = document.audience.filter(
    (audience) => audience.checkTime,
  ).length;
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <ReportHeader title={document.title} typeText="SZAVAZÁS JELENTÉS" />
        <TimeDataSection document={document} />
        <KnownSection document={document} knownCount={knownCount} />
        {("publicity" in document || "isSecret" in document) && (
          <PublicSecretSection document={document} />
        )}
        <VotingSection
          document={document}
          isAuthorOrResponsible={isAuthorOrResponsible}
        />
        {comments?.length > 0 && <CommentSection comments={comments} />}
        <ReportFooter currentUsername={currentUsername} />
      </Page>
    </Document>
  );
};

const SummaryReportPdf = ({ documents, currentUsername }) => (
  <Document>
    <Page size="A4" orientation="landscape" style={styles.page}>
      <ReportHeader
        typeText="ÖSSZESÍTŐ JELENTÉS"
        title={`${documents.length} BEJEGYZÉS`}
      />
      <View style={styles.table}>
        <SummaryTableHeaderRow />
        {documents.map((document) => (
          <SummaryTableRow key={document._id} document={document} />
        ))}
      </View>
      <ReportFooter currentUsername={currentUsername} />
    </Page>
  </Document>
);

const ClosedReportPdf = ({ documents, currentUsername }) => (
  <Document>
    <Page size="A4" orientation="landscape" style={styles.page}>
      <ReportHeader
        typeText="LEZÁRT BEJEGYZÉSEK JELENTÉSE"
        title={`${documents.length} BEJEGYZÉS`}
      />
      <View style={styles.table}>
        <SummaryTableHeaderRow />
        {documents.map((document) => (
          <SummaryTableRow key={document._id} document={document} />
        ))}
      </View>
      <ReportFooter currentUsername={currentUsername} />
    </Page>
  </Document>
);

const UnknownReportPdf = ({ documents, currentUsername }) => {
  const unknownDocuments = documents.filter((document) => {
    const knownCount = document.audience.filter(
      (audience) => audience.checkTime,
    ).length;
    return knownCount < document.audienceDetails.length;
  });
  return (
    <Document>
      <Page size="A4" orientation="landscape" style={styles.page}>
        <ReportHeader
          typeText="MEGISMERÉS HIÁNYOS JELENTÉS"
          title={`${unknownDocuments.length} BEJEGYZÉS`}
        />
        <View style={styles.table}>
          <SummaryTableHeaderRow />
          {unknownDocuments.map((document) => (
            <SummaryTableRow key={document._id} document={document} />
          ))}
        </View>
        <ReportFooter currentUsername={currentUsername} />
      </Page>
    </Document>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export {
  FullReportPdf,
  KnownReportPdf,
  ApplyReportPdf,
  VotingReportPdf,
  SummaryReportPdf,
  ClosedReportPdf,
  UnknownReportPdf,
};
