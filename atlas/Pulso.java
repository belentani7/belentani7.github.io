class Pulso {
    static int[] patron(int pasos, int golpes, int giro) {
        int[] pista = new int[pasos];
        for (int i = 0; i < pasos; i++) {
            pista[i] = ((i + giro) * golpes) % pasos < golpes ? 1 : 0;
        }
        return pista;
    }
    public static void main(String[] args) {
        for (int n : new int[]{8, 12, 16})
            for (int k = 1; k <= n; k++)
                for (int g = 0; g < n; g++) {
                    for (int p : patron(n,k,g)) System.out.print(p);
                    System.out.println();
                }
    }
}
