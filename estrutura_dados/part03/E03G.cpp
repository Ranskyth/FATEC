/*
Ler 20 elementos de uma matriz A tipo vetor e construir uma matriz B de mesma dimensão com os
mesmo elementos da matriz A, sendo que deverão estar invertidos. Ou seja, o primeiro elemento de
A passa a ser o último de B, o segundo elemento de A passa a ser o penúltimo elemento de B e
assim por diante. Apresentar as matrizes A e B lado a lado.
*/

#include "E03G.h"
#include <iostream>
#include <cstdlib>

using namespace std;

int main() {
    setlocale(LC_ALL, "pt_BR.UTF-8");

    const int n = 20;

    double A[n], B[n];

    for (int i = 0; i < n; i++) {
        A[i] = i + 1;
        B[n - 1 - i] = A[i];
    }

    for (int i = 0; i < n; i++) {
        cout << A[i] << "\t" << B[i] << endl;
    }


}