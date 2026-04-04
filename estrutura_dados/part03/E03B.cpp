/*
Ler 8 elementos em uma matriz A tipo vetor. Construir uma matriz B de mesma dimensão com os
elementos da matriz A multiplicados por 3. O elemento B[i] deverá ser implicado pelo elemento
A[i]*3, o elemento B[2] implicado pelo elemento A[2]*3 e assim por diante, até 8. Apresentar o vetor B.
*/

#include "E03B.h"
#include <iostream>
#include <cstdlib>

using namespace std;

int const n = 8;

int main() {
    setlocale(LC_ALL, "pt_BR.UTF-8");

    double A[n], B[n];

    for (int i = 0; i < n; i++) {
        cout << "Digite o valor de A[" << i << "]: ";
        cin >> A[i];
    }

    for (int i = 0; i < n; i++) {
        B[i] = A[i] * 3;
    }

    for (int i = 0; i < n; i++) {
        cout << "B[" << i << "] = " << B[i] << endl;
    }

    return 0;
}