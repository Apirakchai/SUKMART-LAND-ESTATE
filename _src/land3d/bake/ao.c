// sky occlusion of a height field: ao <n> <metres per px> <solid.f32> <tree.f32> <out.u8>   (gcc -O3 -march=native -ffast-math -fopenmp ao.c -lm)
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
static float *rd(const char *f, int n) { float *a = malloc(4L * n * n); FILE *p = fopen(f, "rb"); if (!p || fread(a, 4, (size_t)n * n, p) != (size_t)n * n) { fprintf(stderr, "read %s\n", f); exit(1); } fclose(p); return a; }
int main(int c, char **v) {
  int n = atoi(v[1]); float s = atof(v[2]); float *H = rd(v[3], n), *T = rd(v[4], n); unsigned char *O = malloc((size_t)n * n);
  enum { D = 40 }; float dx[D], dy[D]; for (int i = 0; i < D; i++) { dx[i] = cosf(6.2831853f * (i + .5f) / D); dy[i] = sinf(6.2831853f * (i + .5f) / D); }
#pragma omp parallel for schedule(dynamic, 8)
  for (int y = 0; y < n; y++) for (int x = 0; x < n; x++) {
    float h0 = H[y * n + x], sum = 0;
    for (int d = 0; d < D; d++) {
      float t1 = 0, t2 = 0, st = 1.f, r = 1.f;                                       // tangent of the horizon: solid, foliage
      while (r < 110) { int X = (int)(x + dx[d] * r + .5f), Y = (int)(y + dy[d] * r + .5f); if (X < 0 || Y < 0 || X >= n || Y >= n) break; float q = 1.f / (r * s), a = (H[Y * n + X] - h0) * q, b = (T[Y * n + X] - h0) * q; if (a > t1) t1 = a; if (b > t2) t2 = b; r += st; st *= 1.06f; }
      float o1 = t1 * t1 / (1 + t1 * t1), o2 = t2 * t2 / (1 + t2 * t2); if (o2 < o1) o2 = o1; sum += 1 - o1 - (o2 - o1) * .55f;    // leaves let about half the sky through
    }
    float a = sum / D; if (T[y * n + x] > h0 + 1.f) a *= .74f; a = powf(a, .9f); int q = (int)(a * 255 + .5f); O[y * n + x] = q < 0 ? 0 : q > 255 ? 255 : q;
  }
  FILE *p = fopen(v[5], "wb"); fwrite(O, 1, (size_t)n * n, p); fclose(p); return 0;
}
