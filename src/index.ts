export function healthCheck(): { status: 'ok'; service: string } {
  return { status: 'ok', service: 'vitasphere-patient-centric-secure-medical-record' };
}
