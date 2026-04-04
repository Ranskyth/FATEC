/*
Ler duas matrizes A e B do tipo vetor com 20 elementos. Construir uma matriz C, onde cada
elemento de C é a subtração do elemento correspondente de A com B. Apresentar a matriz C.
*/

#include "E03C.h"
#include <iostream>
#include <cmath>
#include <cstdlib>

using namespace std;

int const n = 20;

int main() {
    setlocale(LC_ALL, "pt_BR.UTF-8");

    double a[n], b[n], c[n];

    for (int i = 0; i < n; i++) {
        a[i] = pow(i, 2);
        b[i] = i;
    }

    for (int i = 0; i < n; i++) {
        c[i] = a[i] - b[i];
    }

    for (int i = 0; i < n; i++) {
        cout << i + 1 << "° - " << c[i] << endl;
    }

    return 0;
}