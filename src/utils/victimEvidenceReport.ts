import { UploadedEvidenceFile } from '../types';

export interface VictimEvidenceReportLabels {
  victimStatementSection: string;
  noVictimStatement: string;
  uploadedEvidenceSection: string;
  noUploadedEvidence: string;
  unknownFileType: string;
  bytesLabel: string;
  uploadPrivacyNote: string;
}

export function buildVictimEvidenceReportLines(
  narrative: string,
  files: UploadedEvidenceFile[],
  labels: VictimEvidenceReportLabels
): string[] {
  return [
    `=== ${labels.victimStatementSection} ===`,
    narrative.trim() || labels.noVictimStatement,
    '',
    `=== ${labels.uploadedEvidenceSection} ===`,
    ...(files.length
      ? files.map((file) => {
          const safeName = file.name.replace(/[\r\n]/g, ' ');
          const fileType = file.type || labels.unknownFileType;
          return `${safeName} (${fileType}, ${file.size} ${labels.bytesLabel})`;
        })
      : [labels.noUploadedEvidence]),
    labels.uploadPrivacyNote,
  ];
}
