

#include "T03P2.h"
#include <iostream>
#include <locale.h>
#include <cmath>

using namespace std;

int const n=3;
double sal[n];
int ida[n];

int main () {

    double x;

    for (int i = 0; i < n ; i ++) {
        cout << "\nDigite salário e idade separados por espaço:";
        cin >> sal[i] >> ida[i];
    }

    for ( int i=0; i<n; i++){
        x = sal[i] * 1.1;
        cout << x << " - " << ida[i] << endl;
    }

    return 0;
}