export function toRna(dna: string) {
  const rna = [];

  for (const nucleotide of dna) {
    const complement = rnaComplement.get(nucleotide);

    if (!complement) {
      throw new Error('Invalid input DNA. ');
    }

    rna.push(complement);
  }

  return rna.join('');
}

export const rnaComplement = new Map([
  ['G', 'C'],
  ['C', 'G'],
  ['T', 'A'],
  ['A', 'U']
]);