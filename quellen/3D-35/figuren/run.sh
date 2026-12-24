#!/bin/bash
# run.sh <figur> <stufen…> – Ausgabe gefiltert
cd /tmp/ftf/bl/src; timeout ${T:-110} ../venv/bin/python jobs.py "$@" 2>&1 | grep -v "Saved\|^$\|^Fra:\|render  \|^Info\|bake  "
