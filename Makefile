.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1621 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1621 demo
grafico:
	./bin/ara1621 grafico > assets/grafico.svg
serve:
	./bin/ara1621 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1621 grafico > /tmp/ara1621-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1621-grafico-check.svg
	./bin/ara1621 demo > /dev/null
	./bin/ara1621 analyze exemplo/dna.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
