/*
Ler duas matrizes do tipo vetor, sendo A com 20 elementos e B com 30 elementos. Construir uma
matriz C, sendo esta a junção das duas outras matrizes. Desta forma, C deverá ter a capacidade de
armazenar 50 elementos. Apresentar a matriz C.
*/

#include "E03F.h"
#include <iostream>
#include <cstdlib>

int const nA = 20;
int const nB = 30;

using namespace std;

int main() {
    setlocale(LC_ALL, "pt_BR.UTF-8");

    int A[nA], B[nB], C[nA + nB];

    for (int i = 0; i < nA; i++) {
        A[i] = i + 1;
    }

    for (int i = 0; i < nB; i++) {
        B[i] = i + 21;
    }

    for (int i = 0; i < nA; i++) {
        C[i] = A[i];
    }

    for (int i = 0; i < nB; i++) {
        C[i + nA] = B[i];
    }

    for (int i = 0; i < nA + nB; i++) {
        cout << C[i] << endl;
    }
}