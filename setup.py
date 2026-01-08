from setuptools import setup, find_packages

def get_version():
    return "1.0.0"

with open("README.md", "r", encoding='utf-8') as fh:
    long_description = fh.read()

with open('requirements.txt') as f:
    requirements = f.read().splitlines()

setup(
    name='text-to-speech-app',
    version=get_version(),
    python_requires=">=3.7",
    author="Siddhesh",
    description="Multi-language text-to-speech with file upload support",
    long_description=long_description,
    long_description_content_type="text/markdown",
    url="https://github.com/siddhesh3940/text-to-speech",
    packages=find_packages(),
    install_requires=requirements,
    classifiers=[
        "Programming Language :: Python :: 3",
        "License :: OSI Approved :: MIT License",
        "Operating System :: OS Independent",
    ],
    include_package_data=True,
    entry_points={
        "console_scripts": [
            "text-to-speech = app:main",
        ],
    }
)