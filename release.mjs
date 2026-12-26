export function release(sha,run) {
  if (!/^[a-f0-9]{40}$/.test(sha)) throw Error('Invalid Git commit');
  if (!/^[1-9][0-9]*$/.test(run)) throw Error('Invalid run number');
  const repo = 'https://github.com/ADjayantan/aws-module-06-ci-cd';
  return {short:sha.slice(0,7),commit:repo+'/commit/'+sha,workflow:repo+'/actions/runs/'+run};
}
export function render(template, data) {
  let output = template;
  for (const [key,value] of Object.entries(data)) {
    const token='{{'+key+'}}';
    if (!output.includes(token)) throw Error('Missing '+key);
    output=output.replaceAll(token,value);
  }
  if (output.includes('{{')) throw Error('Unresolved placeholder');
  return output;
}
