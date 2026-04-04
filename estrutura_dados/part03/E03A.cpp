//  Ler 10 elementos de uma matriz tipo vetor e apresentá-los.

#include "E03A.h"
#include <iostream>
#include "cstdlib"

int const n=10;

using namespace std;

int main() {
    setlocale(LC_ALL, "pt_BR.UTF-8");

    double elemt[n];

    for (int i = 0; i < n; i++) {
        cout << "Digite o valor do elemento " << i + 1 << "° : " << endl;
        cin >> elemt[i];
    }

    for (int i = 0; i < n; i++) {
        cout << i + 1 << "° - " << elemt[i] << endl;
    }

}