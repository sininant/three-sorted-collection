export function merge(
  collection_1: readonly number[],
  collection_2: readonly number[],
  collection_3: readonly number[],
): number[] {
    const result: number[] = [];
    let i = 0;
    let j = 0;
    let k = collection_3.length - 1;
    while (i < collection_1.length || j < collection_2.length || k >= 0) {
        let a,b,c;
        if(i >= collection_1.length) a = Infinity;
        else a = collection_1[i];
        if(j >= collection_2.length) b = Infinity;
        else b = collection_2[j];
        if(k < 0) c = Infinity;
        else c = collection_3[k];
        if(a <= b && a <= c){
            result.push(a);
            i++;
        } else if (b <= a && b <= c) {
            result.push(b);
            j++;
        } else {
            result.push(c);
            k--;
        }
    }
    return result;
}