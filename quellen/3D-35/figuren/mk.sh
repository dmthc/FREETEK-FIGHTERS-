#!/bin/bash
# mk.sh <figur> [Texturgröße] – bauen + packen
cd /tmp/ftf/bl/src; T=${T:-112} ./run.sh $1 make:${2:-1024} 2>&1 | grep -v "zerknüllt\|→" | tail -${L:-14}; ../venv/bin/python export.py $1
